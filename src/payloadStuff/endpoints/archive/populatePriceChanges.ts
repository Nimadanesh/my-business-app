// To populate priceChanges

// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!
// ⚠️☠️ be carefull!

// import { Endpoint } from "payload";
// import { RoleChecker } from "@/payloadStuff/access/utils/RBACUtils";
// import { getLocalApi } from "@/lib/getLocalApi";

// const populatePriceChanges: populatePriceChanges = {
//   path: "/tmp/siroos",
//   method: "get",
//   handler: async (req) => {
//     try {
//       const localApi = await getLocalApi();

//       const startDate = new Date();
//       const minPrice = 900000;
//       const maxPrice = 1500000;

//       // Create all records in parallel
//       await Promise.all(
//         Array.from({ length: 365 }, (_, i) => {
//           const currentDate = new Date(startDate);
//           currentDate.setDate(startDate.getDate() + i);

//           return localApi.create({
//             collection: "price-changes",
//             data: {
//               type: "67d96984f26571eef20fab22",
//               date: currentDate.toISOString(),
//               price: Math.round(minPrice + Math.random() * (maxPrice - minPrice)),
//             },
//           });
//         }),
//       );

//       const tmp = await localApi.find({
//         collection: "price-changes",
//         depth: 0,
//         sort: "-date",
//       });

//       return Response.json({
//         status: "success",
//         data: tmp.docs || [],
//       });
//     } catch (error) {
//       console.error("Get invoices error:", error);
//       return Response.json({ message: "خطای ناشناخته" }, { status: 500 });
//     }
//   },
// };

// export default tmp;
