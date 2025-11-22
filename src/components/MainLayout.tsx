import { ReactNode } from "react";
import { Product, ProductCategory, Solution } from "@/payload-types";
import { getLocalApi } from "@/lib/getLocalApi";
import Nav from "../app/(frontend)/_navigation/nav/Nav";
import Footer from "./Footer";

const MainLayout = async ({ children }: { children: ReactNode }) => {
  const localApi = await getLocalApi();

  const [appSetting, productCategories, products, solutions] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" }),
    (await localApi.find({ collection: "productCategories", sort: "createdAt" }))
      .docs as ProductCategory[],
    (await localApi.find({ collection: "products", sort: "createdAt", pagination: false }))
      .docs as Product[],
    (await localApi.find({ collection: "solutions", sort: "-updatedAt" })).docs as Solution[],
  ]);

  return (
    <div className="mt-20 p-4 pb-0 min-h-dvh">
      <Nav
        {...{
          products,
          productCategories,
          solutions,
          appSetting,
        }}
      />
      {children}
      <Footer
        {...{
          footer: appSetting?.footer,
          products,
          productCategories,
          appSetting,
        }}
      />
    </div>
  );
};

export default MainLayout;
