"use client";

import { Accordion, AccordionContent, AccordionTrigger } from "@/components/ui/accordion";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { defaults, features } from "@/lib/config";
import { cn, groupProductsByCategory, toSlug } from "@/lib/utils";
import { AppSetting, Product, ProductCategory, Solution } from "@/payload-types";
import { AccordionItem } from "@radix-ui/react-accordion";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { X } from "lucide-react";
import Link from "next/link";
import Logo from "../../../../components/Logo";
import NoSSR from "../../../../components/NoSSR";
import Menu from "../../../../components/icons/Menu";
import { ThemeSwitcher } from "../../../../components/theme/theme-switcher";
import NavAuth from "./NavAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import useAuth from "@/lib/Auth";

interface Item {
  title: string;
  slug: string;
  childs?: Item[] | Product[];
}

interface ProductWithChildren extends Product {
  childs?: Item[];
}

// create a nav friendly DS. parent, parent with childs, parent with childs of childs

export default function Nav({
  products,
  productCategories,
  solutions,
  appSetting,
}: {
  products: Product[];
  productCategories: ProductCategory[];
  solutions: Solution[];
  appSetting: AppSetting;
}) {
  const groupedByCategory = groupProductsByCategory(products);
  const { auth } = useAuth();
  const items: Item[] = [];

  const productsItems: any = [];
  productCategories?.forEach((cat) => {
    const childItems = groupedByCategory[cat.title] || []; // Default to an empty array if not iterable
    productsItems.push({
      title: cat.title,
      slug: toSlug(cat.title),
      childs: [...childItems],
    });
  });

  items.push({
    title: "خدمات",
    slug: "features",
    childs: features,
  });

  items.push({
    title: "محصولات",
    slug: "products",
    childs: [...productsItems],
  });

  items.push({
    title: "راهکار ها",
    slug: "solutions",
    childs: solutions,
  });

  items.push({
    title: "پروژه‌ ها",
    slug: "projects",
  });

  // items.push({
  //   title: "آموزش‌",
  //   slug: "tutorials",
  // });

  items.push({
    title: "درباره ما",
    slug: "about",
  });

  items.push({
    title: "تماس با ما",
    slug: "contact",
  });

  return (
    <nav className="bg-header/0 dark:bg-header/70 backdrop-blur z-50 fixed top-0 left-1/2 -translate-x-1/2 w-full flex justify-between p-4 items-center md:max-w-screen-sm">
      <div className="flex items-center gap-4">
        <Drawer direction="right">
          <DrawerTrigger>
            <div className="border border-border rounded p-1">
              <Menu className="fill-foreground" />
            </div>
          </DrawerTrigger>
          <DrawerContent
            renderSeparator={false}
            className="h-dvh max-w-sm w-3/4 py-3 rounded-none overflow-hidden mt-14"
          >
            <VisuallyHidden.Root>
              <DrawerTitle />
            </VisuallyHidden.Root>
            <DrawerHeader className="backdrop-blur sticky top-0 z-10 bg-background/80">
              <div className="flex items-center px-3 justify-between w-full">
                <Link href={"/"} className="hover:no-underline">
                  <Logo appSetting={appSetting} />
                </Link>
                <div className="flex items-center gap-2">
                  <DrawerTrigger>
                    <X />
                  </DrawerTrigger>
                </div>
              </div>
            </DrawerHeader>
            <div className="flex flex-col">
              <Accordion className="px-6 flex-1 overflow-y-auto" type="single" collapsible>
                <NoSSR>
                  <NavAuth />
                </NoSSR>
                {items.map((item) => {
                  const parentHasChild = Array.isArray(item.childs);
                  return (
                    <AccordionItem className="border-none" key={item.title} value={item.title}>
                      {!parentHasChild ? (
                        <Link className="text-foreground" href={`/${item?.slug}`}>
                          <AccordionTrigger
                            showIcon={false}
                            className={cn("bg-card px-4 text-foreground text-base rounded-lg my-2")}
                          >
                            {item.title}
                          </AccordionTrigger>
                        </Link>
                      ) : (
                        <>
                          <AccordionTrigger
                            showIcon={true}
                            className={cn("bg-card px-4 text-base rounded-lg my-2")}
                          >
                            {item.title}
                          </AccordionTrigger>
                          <AccordionContent className="text-base pe-6">
                            <div className="flex flex-col gap-1 justify-start text-end w-full">
                              {item.childs?.map((childItem) => {
                                const childHasChild = Array.isArray(
                                  (childItem as ProductWithChildren)?.childs,
                                );
                                return (
                                  <Accordion key={childItem.title} type="single" collapsible>
                                    <AccordionItem
                                      className="border-none"
                                      key={childItem.title}
                                      value={childItem.title}
                                    >
                                      {!childHasChild ? (
                                        <Link
                                          className="text-foreground"
                                          href={`/${item?.slug}/${toSlug(childItem?.slug)}`}
                                        >
                                          <AccordionTrigger
                                            showIcon={false}
                                            key={childItem.title}
                                            href={`/${item?.slug}/${toSlug(childItem?.slug)}`}
                                            className={cn(
                                              "bg-card px-4 text-foreground text-base rounded-lg my-2",
                                            )}
                                          >
                                            {childItem.title}
                                          </AccordionTrigger>
                                        </Link>
                                      ) : (
                                        <>
                                          <AccordionTrigger
                                            showIcon={true}
                                            key={childItem.title}
                                            href={`/${item?.slug}/${toSlug(childItem?.slug)}`}
                                            className={cn(
                                              "bg-card px-4 text-foreground text-base rounded-lg my-2",
                                            )}
                                          >
                                            {childItem.title}
                                          </AccordionTrigger>
                                          <AccordionContent className="text-base w-full">
                                            {(childItem as ProductWithChildren)?.childs?.map(
                                              (childsChild: Item) => (
                                                <div
                                                  key={childsChild.title}
                                                  className="bg-card text-start rounded-lg w-full my-3 py-2 px-4"
                                                >
                                                  <Link
                                                    className="text-foreground"
                                                    href={`/${item?.slug}/${childItem?.slug}/${toSlug(childsChild?.title)}`}
                                                  >
                                                    <div className="">{childsChild.title}</div>
                                                  </Link>
                                                </div>
                                              ),
                                            )}
                                          </AccordionContent>
                                        </>
                                      )}
                                    </AccordionItem>
                                  </Accordion>
                                );
                              })}
                            </div>
                          </AccordionContent>
                        </>
                      )}
                    </AccordionItem>
                  );
                })}
              </Accordion>
              <DrawerFooter className="sticky bottom-0 bg-background/80 backdrop-blur border-t mt-auto pb-safe">
                <ThemeSwitcher />
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
        <div className="flex items-center gap-4">
          {auth?.user && (
            <Link href={"/user/profile"} className="cursor-pointer">
              <Avatar className={cn("cursor-pointer w-8 h-8")}>
                <AvatarImage
                  src={typeof auth?.user?.avatar === "object" ? auth?.user?.avatar?.url : undefined}
                />
                <AvatarFallback>
                  <Image src="/images/user.png" alt="fallback avatar" fill />
                </AvatarFallback>
              </Avatar>
            </Link>
          )}
          <Link href={"/"} className="text-foreground hover:no-underline">
            <Logo appSetting={appSetting} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
