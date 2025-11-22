import { notFound } from "next/navigation";

export const revalidate = 0;

export default async function Page() {
  return notFound();
}

// import GradBg from "@/components/GradBg";
// import Layout from "@/components/Layout";
// import ProductCard from "@/components/product/ProductCard";
// import { Separator } from "@/components/ui/separator";
// import { getPayload } from "@/lib/getPayload";
// import { Args } from "@/lib/types";
// import { groupProductsByCategory, toSlug } from "@/lib/utils";
// import { Product, ProductCategory } from "@/payload-types";
// import React from "react";

// export const revalidate = 0;

// export default async function Page({ params: paramsPromise }: Args) {
//   const { slug = "" } = await paramsPromise;
//   const payload = await getPayload();

//   const [productCategories, products] = await Promise.all([
//     (await payload.find({ collection: "productCategories", sort: "createdAt" }))
//       .docs as ProductCategory[],
//     (await payload.find({ collection: "products", sort: "createdAt", pagination: false }))
//       .docs as Product[],
//   ]);

//   const groupedByCategory = groupProductsByCategory(products);

//   const productsItems: any = [];
//   productCategories?.forEach((cat) => {
//     productsItems.push({
//       title: cat.title,
//       slug: toSlug(cat.title),
//       childs: [...(groupedByCategory[cat.title] || [])],
//     });
//   });

//   return (
//     <Layout>
//       <main>
//         {Object.keys(groupedByCategory).map((group) => {
//           return (
//             <section key={group} className="space-y-4 mb-28">
//               <GradBg>
//                 <h2 className="text-center rounded-md p-2 font-bold">{group}</h2>
//               </GradBg>
//               <Separator />
//               <div className="space-y-4">
//                 {groupedByCategory[group].map((product) => (
//                   <ProductCard key={product.id} product={product} />
//                 ))}
//               </div>
//             </section>
//           );
//         })}
//       </main>
//     </Layout>
//   );
//   if (slug === "") {
//   } else {
//     // return notFound()
//   }
// }
