import Nav from "@/app/(frontend)/_navigation/nav/Nav";
import { ceilingPanel, wallPanel } from "@/lib/config";
import { getLocalApi } from "@/lib/getLocalApi";
import { getStartOfCurrentDay, getStartOfNextDay } from "@/lib/utils";
import { Product, ProductCategory } from "@/payload-types";

export default async function Header() {
  const localApi = await getLocalApi();

  const fetchTodaysPrices = async (panelId: string) => {
    return await localApi.find({
      collection: "price-changes",
      limit: 10,
      page: 1,
      sort: "date",
      where: {
        and: [
          {
            "type.id": {
              equals: panelId,
            },
          },
          {
            date: {
              greater_than_equal: getStartOfCurrentDay(),
            },
          },
          {
            date: {
              less_than_equal: getStartOfNextDay(),
            },
          },
        ],
      },
    });
  };

  const [appSetting, productCategories, products, solutions] = await Promise.all([
    localApi.findGlobal({ slug: "app-setting" }),
    (
      await localApi.find({
        collection: "productCategories",
        sort: "createdAt",
      })
    ).docs as ProductCategory[],
    (
      await localApi.find({
        collection: "products",
        sort: "createdAt",
        pagination: false,
      })
    ).docs as Product[],
    (await localApi.find({ collection: "solutions", sort: "-updatedAt" })).docs,
    (await fetchTodaysPrices(ceilingPanel.id)).docs,
    (await fetchTodaysPrices(wallPanel.id)).docs,
  ]);

  return (
    <Nav
      {...{
        products,
        productCategories,
        solutions,
        appSetting,
      }}
    />
  );
}
