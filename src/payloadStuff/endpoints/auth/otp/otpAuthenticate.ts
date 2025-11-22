import type { Endpoint } from "payload";
import type { User } from "@/payload-types";
import { times } from "@/lib/config";
import { generateOTP, generateTimeFromNow } from "@/lib/utils";
import { sendOtpSms } from "@/lib/sendOtpSms";
import { userL2FormSchema } from "@/components/common/userFormSchema";

const sendOtp = async (phoneNumber: string, code: string) => {
  try {
    await sendOtpSms(phoneNumber, code);
  } catch (err) {
    return Response.json({ message: "خطا در ارسال پیامک", error: err }, { status: 500 });
  }
};

export const otpAuthenticate: Endpoint = {
  path: "/auth/otp/authenticate",
  method: "post",
  handler: async (req) => {
    try {
      if (!req.json) {
        return Response.json({ message: "درخواست نامعتبر است" }, { status: 400 });
      }

      const userData = await req.json();
      const noOtp = userData.noOtp;
      delete userData.noOtp;
      const parsedData = userL2FormSchema.safeParse(userData);

      if (!parsedData.success) {
        return Response.json(
          {
            message: parsedData.error.message,
            errors: parsedData.error.format(),
          },
          { status: 400 },
        );
      }

      const { phoneNumber, name, lastName, state, info } = parsedData.data;
      const isRequestingForUserL2 = info?.address && info?.businessName && info?.businessActivity;

      const users = await req.payload.find({
        collection: "users",
        limit: 1,
        depth: 0,
        where: { "otp.phoneNumber": { equals: phoneNumber } },
      });

      const generatedOtp = generateOTP();

      // new user signup
      if (users.docs.length === 0) {
        sendOtp(phoneNumber || "", generatedOtp);

        await req.payload.create({
          collection: "users",
          data: {
            name,
            lastName,
            email: phoneNumber + "@panelhub.ir",
            password: Math.random().toString(36).slice(-12) + Math.random().toString(36).slice(-12), // a random strong password on behalf of the user
            state: state as User["state"],
            roles: isRequestingForUserL2 ? ["user-l1", "user-l2"] : ["user-l1"],
            otp: {
              phoneNumber,
              code: generatedOtp,
              expiry: generateTimeFromNow(times.otpWait.ms).toString(),
            },
            info,
          },
        });

        return Response.json({ phoneNumber, message: "اطلاعات کاربر با موفقیت ثبت شد" });
      } else {
        const user = users.docs[0];

        // Check if there's an existing OTP that hasn't expired yet
        if (user.otp?.expiry) {
          const exipiry = new Date(user.otp?.expiry ?? "");
          if (exipiry.getTime() > Date.now()) {
            const remainingMs = exipiry.getTime() - Date.now();
            const minutes = Math.floor(remainingMs / (60 * 1000));
            const seconds = Math.ceil((remainingMs % (60 * 1000)) / 1000);
            const timeMessage =
              minutes > 0 ? `${minutes} دقیقه و ${seconds} ثانیه` : `${seconds} ثانیه`;
            return Response.json(
              {
                message: `لطفا ${timeMessage} صبر کنید و دوباره تلاش کنید.`,
              },
              {
                status: 429,
              },
            );
          }
        }

        if (!noOtp) sendOtp(phoneNumber || "", generatedOtp);

        const updatedUser = await req.payload.update({
          collection: "users",
          id: user.id,
          data: {
            name,
            lastName,
            state: state as User["state"],
            roles:
              user.roles?.includes("user-l2") || isRequestingForUserL2
                ? ["user-l1", "user-l2"]
                : ["user-l1"],
            otp: !noOtp
              ? {
                  phoneNumber,
                  code: generatedOtp,
                  expiry: generateTimeFromNow(times.otpWait.ms).toString(),
                }
              : { phoneNumber },
            info,
          },
        });

        return Response.json({ phoneNumber, message: "کد تایید ارسال شد" });
      }
    } catch (error) {
      return Response.json({
        message: "خطا در پردازش درخواست",
        error,
      });
    }
  },
};
