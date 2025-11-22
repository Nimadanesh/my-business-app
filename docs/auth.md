# AUTH

still like the many other parts of the app, we use payload auth for authentication.
read about payload auth [here](https://payloadcms.com/docs/authentication/overview).  
and payload JWT Strategy [here](https://payloadcms.com/docs/authentication/jwt).

## Admins

- email and password: payload handles admin panel and api auth for us. ([Users.ts](../src/collections/Users/Users.ts))

## Users

- sms otp: we just added [custom endpoints](../src/payloadStuff/endpoints/auth) for sms otp. (tweaking with [client.rest](client.rest) might be helpful)

for protected routes and handeling auth on client side, we use [AuthComponent](../src/components/auth/AuthComponent.tsx) and [AuthComponent2](../src/components/auth/AuthComponent2.tsx), [Auth.ts](../src/lib/Auth.ts), [CheckUserToken.tsx](../src/components/auth/CheckUserToken.tsx), [axiosInstance.ts](../src/lib/api/axiosInstance.ts), and Nextjs Layouts(server redirects).

## Related Docs

- [RBAC](rbac.md)
- [API](api.md)
