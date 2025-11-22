// import React, { cache } from "react";
// import { RichText } from "@/components/RichText";
// import { getPayload } from "@/lib/getPayload";
// import { AppSetting, Product } from "@/payload-types";
// import Nav from "@/components/Nav/Nav";
// import { Args } from "@/lib/types";

// export const revalidate = 0;

// export async function generateStaticParams() {
//   const payload = await getPayload()
//   const posts = await payload.find({
//     collection: 'blog',
//     draft: false,
//     limit: 1000,
//     overrideAccess: false,
//     pagination: false,
//   })

//   const params = posts.docs.map(({ slug }) => {
//     return { slug }
//   })

//   return params
// }

// export default async function Page({ params: paramsPromise }: Args) {
//   const { slug = "" } = await paramsPromise;
//   const url = "/blog/" + slug;
//   const { blog, products } = await queryPostBySlug({ slug });
//   return (
//     <article className="w-full xl:w-1/2 mx-auto flex flex-col justify-center align-middle items-center p-10">
//       <Nav
//         {...{
//           products,
//         }}
//       />
//       <div className="mt-20">
//         <RichText data={blog?.content} />
//       </div>
//     </article>
//   );
// }

// export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
//   const { slug = '' } = await paramsPromise
//   const post = await queryPostBySlug({ slug })

//   return generateMeta({ doc: post })
// }

// const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
//   const payload = await getPayload();

//   const blog = await payload.findByID({
//     collection: "blog",
//     id: slug,
//   });

//   const products = (
//     await payload.find({
//       collection: "products",
//       limit: 20,
//       page: 1,
//     })
//   )?.docs as Product[];

//   return { blog, products };
// });

import { notFound } from "next/navigation";

export default function Page() {
  notFound();
}
