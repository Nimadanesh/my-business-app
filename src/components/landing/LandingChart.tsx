"use client";

import { Line, LineChart, XAxis, YAxis } from "recharts";

import { Card, CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import Dot from "../Dot";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { axiosInstance } from "@/lib/api/axiosInstance";
import { ceilingPanel, wallPanel } from "@/lib/config";
import { dateToJalaali } from "@/lib/utils";
import { PriceChange } from "@/payload-types";
import { useQuery } from "@tanstack/react-query";
import GradBg from "../GradBg";
import { Skeleton } from "../ui/skeleton";

const chartConfig = {
  price: {
    label: "تومان",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function LandingChart() {
  const [currentPanel, setCurrentPanel] = React.useState(ceilingPanel);
  const [chartData, setChartData] = React.useState<any>();

  const query = useQuery({
    queryKey: ["parice-change" + currentPanel.id],
    queryFn: async () =>
      await axiosInstance.get(
        `/api/price-changes?limit=25&page=1&sort=date&where%5Bor%5D%5B0%5D%5Band%5D%5B0%5D%5Btype%5D%5Bequals%5D=${currentPanel.id}`,
      ),
  });

  React.useEffect(() => {
    if (!query.data) return;
    const priceChangeDocs = query?.data.data?.docs as PriceChange[] | undefined;

    const tmp = priceChangeDocs?.map((doc) => {
      return {
        price: doc.price,
        date: dateToJalaali(doc.date, {
          showDay: false,
        }),
      };
    });
    setChartData(tmp);
  }, [query.data]);

  return (
    <div className="mt-10 flex flex-col gap-3">
      <div className="px-3 flex justify-start gap-3 align-middle items-center pb-1">
        <Dot />
        <div className="">تغییرات قیمت پانل یورتان</div>
        {/* <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="justify-between"
            >
              {currentPanel
                ? panelsDocs?.find((panel) => panel.id === currentPanel)?.title
                : 'پانل را انتخاب کنید...'}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0">
            <Command value={currentPanel}>
              <CommandInput placeholder="پانل را انتخاب کنید..." />
              <CommandList>
                <CommandEmpty>پانل پیدا نشد.</CommandEmpty>
                <CommandGroup>
                  {panelsDocs?.map((panel) => (
                    <CommandItem
                      key={panel.id}
                      value={panel.id}
                      onSelect={(currentValue) => {
                        setCurrentPanel(currentValue === currentPanel ? '' : currentValue)
                        setOpen(false)
                      }}
                    >
                      <Check
                        className={cn(
                          'mr-2 h-4 w-4',
                          currentPanel === panel.id ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                      {panel.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover> */}
      </div>

      <Card className="p-2 pb-6">
        <CardContent className="p-0">
          <div className="pb-12 px-4 pt-2 ">
            <GradBg>
              {[ceilingPanel, wallPanel].map((panel) => (
                <Button
                  className=" flex-1 w-full m-[0.4rem]"
                  variant={currentPanel.id === panel.id ? "default" : "ghost"}
                  key={panel.id}
                  color="primary"
                  onClick={() => {
                    setCurrentPanel(panel);
                  }}
                >
                  {panel.title}
                </Button>
              ))}
            </GradBg>
          </div>
          {query.isLoading ? (
            <div className="px-2">
              <Skeleton className="w-full px-4 h-full min-w-[200px] min-h-[200px]" />
            </div>
          ) : (
            <ChartContainer config={chartConfig} dir="ltr" className="p-1.5 md:p-6">
              <LineChart className="pr-6 scale-110" accessibilityLayer data={chartData}>
                <XAxis dataKey="date" tickLine={false} angle={-45} textAnchor="end" height={70} />
                <YAxis
                  dataKey="price"
                  tickLine={false}
                  tickFormatter={(value) => value.toLocaleString()}
                />
                <ChartTooltip
                  position={{ y: -10 }}
                  cursor={{
                    strokeDasharray: "3 3",
                    stroke: "hsl(var(--foreground))",
                    strokeWidth: 1,
                    opacity: 1,
                  }}
                  content={
                    <ChartTooltipContent
                      hideLabel
                      hideIndicator
                      className="bg-primary/10 text-primary"
                      color="hsl(var(--primary))"
                    />
                  }
                />
                <Line
                  dataKey="price"
                  type="linear"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
