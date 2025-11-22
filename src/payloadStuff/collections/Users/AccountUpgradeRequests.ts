// import type { CollectionConfig } from "payload";
// import readUser from "./access/readUser";
// import { admins } from "../access/admins";
// import { userL1 } from "../access/userL1";

// export const AccountUpgradeRequests: CollectionConfig = {
//   slug: "accountUpgradeRequests",
//   labels: {
//     singular: "درخواست ارتقا حساب",
//     plural: "درخواست های ارتقا حساب",
//   },
//   admin: {
//     useAsTitle: "user",
//   },
//   access: {
//     read: readUser,
//     create: userL1,
//     update: admins,
//     delete: admins,
//     admin: admins,
//   },

//   fields: [
//     {
//       name: "user",
//       type: "relationship",
//       label: "کاربر",
//       relationTo: "users",
//     },
//     {
//       name: "createdAt",
//       label: "تاریخ درخواست",
//       type: "date",
//       admin: {
//         date: {
//           pickerAppearance: "dayAndTime",
//         },
//       },
//     },
//     {
//       name: "status",
//       type: "select",
//       label: "وضعیت",
//       options: ["pending", "approved", "rejected"],
//     },
//   ],
// };
