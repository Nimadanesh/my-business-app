import OrderForm from "@/components/features/OrderForm/OrderForm";
import { getLocalApi } from "@/lib/getLocalApi";
import { AppSetting, Product, ProductCategory } from "@/payload-types";
import { CollectionSlug, GlobalSlug } from "payload";

export const revalidate = 0;

export default async function Page() {
  const localApi = await getLocalApi();

  const [productCategories, products, appSetting] = await Promise.all([
    (await localApi.find({ collection: "productCategories" as CollectionSlug, sort: "createdAt" }))
      .docs as ProductCategory[],
    (
      await localApi.find({
        collection: "products" as CollectionSlug,
        sort: "createdAt",
        pagination: false,
      })
    ).docs as Product[],
    (await localApi.findGlobal({
      slug: "app-setting" as GlobalSlug,
    })) as AppSetting,
  ]);

  return (
    <OrderForm appSetting={appSetting} productCategories={productCategories} products={products} />
  );
}
