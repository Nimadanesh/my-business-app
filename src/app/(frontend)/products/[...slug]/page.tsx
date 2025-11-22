// import GradBg from "@/components/GradBg";
// import Layout from "@/components/Layout";
// import ProductCard from "@/components/product/ProductCard";
// import { Separator } from "@/components/ui/separator";
// import { getPayload } from "@/lib/getPayload";
// import { Args } from "@/lib/types";
// import { toSlug } from "@/lib/utils";
// import { Product } from "@/payload-types";
import { notFound } from "next/navigation";
// import React from "react";

// export const revalidate = 0;

export default async function Page() {
  notFound();
}

// export default async function Page({ params: paramsPromise }: Args) {
//   const { slug = "" } = await paramsPromise;
//   const pageType =
//     slug.length === 1 ? "prodcutCategory" : slug.length === 2 ? "singleProduct" : "notFound";

//   if (pageType === "notFound") {
//     notFound();
//   }

//   const payload = await getPayload();

//   const [products] = await Promise.all([
//     (await payload.find({ collection: "products", sort: "createdAt", pagination: false }))
//       .docs as Product[],
//   ]);

//   let productsToRender: Product[] = [];

//   if (pageType === "prodcutCategory") {
//     if (slug[0] === "uncategorized") {
//       productsToRender = products.filter((p) => !p.category);
//     } else {
//       productsToRender = products.filter((p) => toSlug(p?.category?.title) === slug[0]);
//     }
//   }

//   if (pageType === "singleProduct") {
//     productsToRender = products.filter((p) => toSlug(p?.title) === slug[1]);
//   }

//   if (productsToRender.length === 0) {
//     notFound();
//   }

//   const ptr = productsToRender[0];

//   return (
//     <Layout>
//       <main className="space-y-4 mb-28">
//         {pageType === "prodcutCategory" ? (
//           <>
//             <GradBg>
//               <h2 className="text-center rounded-md p-2 font-bold">{ptr?.category?.title}</h2>
//             </GradBg>
//             <Separator />
//             <div className="space-y-4">
//               {productsToRender.map((product) => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           </>
//         ) : (
//           <>
//             <ProductCard product={ptr} />
//           </>
//         )}
//       </main>
//     </Layout>
//   );
// }
