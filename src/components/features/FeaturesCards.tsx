"use client";

import { features } from "@/lib/config";
import Link from "next/link";
import GradBg from "../GradBg";
import AngleLeftSmall from "../icons/AngleLeftSmall";
import IconFolderEdit from "../icons/IconFolderEdit";
import IconMoneyConvert from "../icons/IconMoneyConvert";
import IconMoneyWithdrawal from "../icons/IconMoneyWithdrawal";
import { Card } from "../ui/card";

export default function FeaturesCards() {
  return (
    <div className="flex flex-col gap-3">
      {features.map((service) => {
        return (
          <Link
            className="hover:no-underline"
            key={service.title}
            href={`/features/${service.slug}`}
          >
            <Card className="flex flex-row items-center justify-between">
              <div className="flex flex-row justify-start align-middle items-center gap-4">
                <GradBg>
                  <div className="p-4">
                    {service.slug.includes("pre-invoice") ? (
                      <IconMoneyWithdrawal />
                    ) : service.slug.includes("amazing-offers") ? (
                      <IconMoneyConvert />
                    ) : (
                      <IconFolderEdit />
                    )}
                  </div>
                </GradBg>
                <div className="text-start space-y-1">
                  <div>
                    <h3 className="">{service.title}</h3>
                  </div>
                  <div className="opacity-60 text-[0.85rem]">
                    <p>{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-[1px] ps-4">
                <AngleLeftSmall className="scale-150  fill-foreground" />
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
