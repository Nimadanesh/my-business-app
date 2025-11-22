import { Card } from "@/components/ui/card";
import { AppSetting } from "@/payload-types";
import { todayInJalaali } from "@/lib/utils";
import ExcalamationCircleIcon from "@/components/icons/ExcalamationCircleIcon";
import FreeConsultationCTA from "@/components/FreeConsultationCTA";
import Heading from "@/components/Heading";

interface AveragePriceData {
  title: string;
  price?: number;
}

interface AveragePriceCardProps {
  averagePriceData: AveragePriceData[];
  appSetting: AppSetting;
}

export function AveragePriceCard({ averagePriceData, appSetting }: AveragePriceCardProps) {
  if (!averagePriceData[0].price && !averagePriceData[1].price) return null;

  return (
    <div className="p-3 space-y-3 mt-12">
      <Heading title=" قیمت روز پانل‌ در بازار" />

      <Card>
        <div className="space-y-6">
          <div className="text-sm">امروز {todayInJalaali()}</div>
          {averagePriceData.map((data) => {
            if (!data.price) return null;
            return (
              <div key={data.title} className="space-y-2">
                <div className="flex gap-2 justify-start items-center align-middle">
                  <h3 className="font-semibold">{data.price?.toLocaleString()}</h3>
                  <div className="text-sm opacity-50">تومان</div>
                </div>
                <div className="flex gap-2 justify-start items-center align-middle">
                  <div>
                    <ExcalamationCircleIcon />
                  </div>
                  <p className="text-[0.8rem] text-foreground/50">
                    {`میانگین قیمت ساندویچ پانل `}
                    <span className="text-foreground">{data.title}</span>
                    {` در بازار`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <div className="">
        <FreeConsultationCTA className="w-full" ctaNumber={appSetting.ctaNumber} />
      </div>
    </div>
  );
}
