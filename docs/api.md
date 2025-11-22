# API

pyaload gives us three types of apis(but we only two of then). read about them [here](https://payloadcms.com/docs).

- [Local API](https://payloadcms.com/docs/local-api/overview)
  - use cases: server rendered pages, custome auth login in [sms otp auth](src/app/endpoints/auth), and custome endpoints (look at `endpoints` in `payload.config.ts`)
  - ⚠️ it's doesn't have any restrictions, and works like sudo/admin user if we consider project as a linux system. so be careful with it.
  - only accessible in server side.
  - search for `getLocalApi` in the codebase for example implementations.
- [Rest API](https://payloadcms.com/docs/rest-api/overview)
  - generated automatically by payload. + some custom endpoints.
  - use cases: frontend/client, and other non-admin api consumers(userL1, userL2)
  - as it's a rest api andpublically accessible, it has restrictions, set by payload AUTH and RBAC.
  - you may find the endpoints in the admin panel itself. and use something like axios and react-query to consume them, or use one of custome endpoins.
