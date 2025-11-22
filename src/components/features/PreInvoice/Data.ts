import { Media } from "@/payload-types";

export interface PreInvoiceOption {
  id: string;
  title: string;
  image?: string | Media | null | undefined;
  [key: string]: any;
}

export const installationDirectionOptions: PreInvoiceOption[] = [
  {
    id: "1",
    title: "عمودی",
    image: {
      url: "/installation-direction-vertical.png",
      width: 115.5,
      height: 86.5,
      alt: "نمای پنل عمودی",
    },
  },
  {
    id: "2",
    title: "افقی",
    image: {
      url: "/installation-direction-horizontal.png",
      width: 115.5,
      height: 86.5,
      alt: "نمای پنل افقی",
    },
  },
];

export const connectionOptions: PreInvoiceOption[] = [
  {
    id: "1",
    title: "پیچ مخفی",
    image: {
      url: "/hidden-screw.png",
      width: 181,
      height: 67,
      alt: "پیچ مخفی",
    },
  },
  {
    id: "2",
    title: "پیچ هویدا",
    image: {
      url: "/visible-screw.png",
      width: 181,
      height: 67,
      alt: "پیچ هویدا",
    },
  },
];

export const defaultThikness = 6;
export const defaultDimension = 24;
