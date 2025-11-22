import FeaturesCards from "@/components/features/FeaturesCards";
import Footer from "@/components/Footer";
import FreeConsultationCTA from "@/components/FreeConsultationCTA";
import Heading from "@/components/Heading";
import ExcalamationCircleIcon from "@/components/icons/ExcalamationCircleIcon";
import LandingCarousel from "@/components/landing/LandingCarousel";
import { LandingChart } from "@/components/landing/LandingChart";
import { AveragePriceCard } from "@/components/landing/AveragePriceCard";
import ProductsSection from "@/components/landing/ProductsSection";
import { Card } from "@/components/ui/card";
import { ceilingPanel, wallPanel } from "@/lib/config";
import { getLocalApi } from "@/lib/getLocalApi";
import { getStartOfCurrentDay, getStartOfNextDay, todayInJalaali, toSlug } from "@/lib/utils";
import { AppSetting, PriceChange, Product, ProductCategory } from "@/payload-types";
import { Maximize, Minus } from "lucide-react";
import Link from "next/link";
import Header from "./_navigation/header";
import { Metadata } from "next";

const calculateAveragePrice = (data: PriceChange[]) => {
  if (!Array.isArray(data) || data.length === 0) return;

  const total = data.reduce((sum, item) => sum + item.price, 0);
  const average = total / data.length;

  return Math.round(average);
};

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const localApi = await getLocalApi();
  const appSetting = (await localApi.findGlobal({ slug: "app-setting" })) as AppSetting;

  return {
    title: `${appSetting.app_title} | ${appSetting.app_description}`,
    description: appSetting.app_description || "",
  };
}

const Home = async () => {
  const localApi = await getLocalApi();

  // TODO read price changes from products.prices.docs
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

  const [
    appSetting,
    productCategories,
    products,
    solutions,
    todaysPricesCeilingPanels,
    todaysPricesForWallPanels,
    tutorials,
  ] = await Promise.all([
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
    (
      await localApi.find({
        collection: "tutorials",
        limit: 5,
        page: 1,
        sort: "-updatedAt",
      })
    ).docs,
  ]);

  const averagePriceData = [
    {
      title: "سقفی",
      price: calculateAveragePrice(todaysPricesCeilingPanels),
    },
    {
      title: "دیواری",
      price: calculateAveragePrice(todaysPricesForWallPanels),
    },
  ];

  return (
    <>
      <Header />
      <main>
        <div className="p-3 mt-20 mb-4 flex flex-col gap-1">
          <Heading title="خدمات ما" />
          <FeaturesCards />
        </div>

        {appSetting?.landing?.firstBannersGroup && (
          <LandingCarousel banners={appSetting.landing.firstBannersGroup} />
        )}

        <div className="p-3 mt-4">
          <LandingChart />
        </div>

        <AveragePriceCard
          averagePriceData={averagePriceData}
          appSetting={appSetting as AppSetting}
        />

        <ProductsSection
          {...{
            products,
            productCategories,
          }}
        />
        {appSetting?.landing?.secondBannersGroup && (
          <LandingCarousel banners={appSetting.landing.secondBannersGroup} />
        )}

        <div className="p-3 mt-16 mb-8 flex flex-col gap-2">
          <Heading title="آنچه در مورد ساندویچ پانل باید بدانید!" />

          <Card className="flex flex-col gap-6 text-sm">
            {tutorials.map((tutor) => (
              <Link
                key={tutor.id}
                className=" inline-flex items-center gap-3"
                href={`/tutorials/${toSlug(tutor?.title) || tutor?.id}`}
              >
                <Minus />
                <div>{tutor.title}</div>
              </Link>
            ))}
            <Link className="inline-flex items-center gap-3" href={`/tutorials/`}>
              <Maximize />
              <div>{"مقالات بیشتر"}</div>
            </Link>
          </Card>
        </div>

        <Footer
          {...{
            footer: appSetting.footer,
            products,
            productCategories,
            appSetting,
          }}
        />
      </main>
    </>
  );
};

export default Home;
