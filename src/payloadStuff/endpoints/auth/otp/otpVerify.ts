import { NextResponse } from "next/server";
import { object, string } from "zod";
import { jwtSign, type Endpoint } from "payload";
import { isValidIranianPhoneNumber } from "@/lib/utils";

const requestBodySchema = object({
  phoneNumber: string().refine(isValidIranianPhoneNumber, {
    message: "شماره موبایل وارد شده معتبر نمی باشد",
  }),
  code: string(),
});

export const verifyOtp: Endpoint = {
  path: "/auth/otp/verify",
  method: "post",
  handler: async (req) => {
    let phoneNumber = "";
    let code = "";

    /** Parse request body */
    if (req.json) {
      const data = await req.json();
      const parsedData = requestBodySchema.safeParse(data);

      if (!parsedData.success) {
        return NextResponse.json(
          {
            message: "درخواست نامعتبر است",
            errors: parsedData.error.format(),
          },
          {
            status: 400,
          },
        );
      }

      phoneNumber = parsedData.data.phoneNumber;
      code = parsedData.data.code;
    }

    /** Find matching Customer */
    const users = await req.payload.find({
      collection: "users",
      limit: 1,
      depth: 1,
      where: {
        and: [
          {
            "otp.phoneNumber": {
              equals: phoneNumber,
            },
          },
        ],
      },
    });

    if (users.totalDocs === 0) {
      return Response.json({ message: "کاربری با این مشخصات یافت نشد." }, { status: 404 });
    }

    const user = users.docs[0];

    if (!user?.otp?.expiry || new Date(user.otp.expiry).getTime() < Date.now()) {
      return NextResponse.json(
        {
          message: "کد منقضی شده است",
        },
        {
          status: 401,
        },
      );
    }

    if (user.otp.code !== code) {
      return NextResponse.json(
        {
          message: "کد صحیح نمی‌باشد",
        },
        {
          status: 401,
        },
      );
    }

    const collectionConfig = req.payload.collections.users.config;

    /** Unset OTP fields */
    const updatedUser = await req.payload.update({
      collection: "users",
      id: user.id,
      data: {
        otp: {
          code: null,
          expiry: null,
        },
        // active: true,
      },
    });

    /** Generate JWT */

    // Prepare fields to sign following the same pattern as login operation
    const fieldsToSign = {
      collection: collectionConfig.slug,
      id: user.id,
      phoneNumber: user?.otp?.phoneNumber,
      roles: user.roles,
      email: phoneNumber + "@panelhub.ir",
    };

    // Add session ID if sessions are enabled
    if (collectionConfig.auth.useSessions) {
      // Generate a new session ID for OTP authentication
      const { nanoid } = await import("nanoid");
      const newSessionID = nanoid();

      // Add session to user
      const now = new Date();
      const tokenExpInMs = collectionConfig.auth.tokenExpiration * 1000;
      const expiresAt = new Date(now.getTime() + tokenExpInMs);

      const session = {
        id: newSessionID,
        createdAt: now.toISOString(),
        expiresAt: expiresAt.toISOString(),
      };

      if (!user.sessions?.length) {
        user.sessions = [session];
      } else {
        // Remove expired sessions and add new one
        user.sessions = user.sessions.filter((s) => new Date(s.expiresAt).getTime() > Date.now());
        user.sessions.push(session);
      }

      // Update user with new session
      await req.payload.update({
        collection: "users",
        id: user.id,
        data: { sessions: user.sessions },
      });

      // Add session ID to fields to sign
      (fieldsToSign as any).sid = newSessionID;
    }

    const { exp, token } = await jwtSign({
      fieldsToSign,
      secret: req.payload.secret,
      tokenExpiration: collectionConfig.auth.tokenExpiration,
    });

    const response = {
      user,
      token,
      exp,
    };

    return NextResponse.json(response);
  },
};
