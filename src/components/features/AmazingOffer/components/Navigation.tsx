import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const Navigation = ({
  icon = "horizontal",
  border = true,
}: {
  icon?: "horizontal" | "vertical";
  border?: boolean;
}) => {
  const items = [
    {
      title: "محصولات",
      href: "/features/amazing-offers",
    },
    {
      title: "پیگیری سفارشات",
      href: "/features/amazing-offers/invoices",
    },
    {
      title: "پیگیری سفارشات اختصاصی",
      href: "/features/amazing-offers/custom-invoices",
    },
    {
      title: "نشان شده ها",
      href: "/features/amazing-offers/bookmarks",
    },
    {
      title: "خانه",
      href: "/",
    },
  ];

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger>
        <div>
          <Button
            variant="ghost"
            size="icon"
            className={`border ${border ? "border-border" : "border-transparent"}`}
          >
            {icon === "horizontal" ? (
              <MoreHorizontal className="h-5 w-5" />
            ) : (
              <MoreVertical className="h-5 w-5" />
            )}
          </Button>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-background border-border" align="end">
        <DropdownMenuGroup>
          {items.map((item) => (
            <DropdownMenuItem key={item.href} asChild>
              <Link
                className="hover:no-underline text-[1rem] cursor-pointer text-foreground leading-6"
                href={item.href}
              >
                {item.title}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
