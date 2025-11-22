import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import jalaali from "jalaali-js";
import { Product } from "@/payload-types";
import { userRolesOptions } from "./config";
import { customAlphabet } from "nanoid";
import { Formatters } from "react-day-picker";
import { format as jalaliFormat } from "date-fns-jalali";
import { AuthData } from "@/lib/types/types";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const jalaaliMonths = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

export const dateToJalaali = (
  date: Date | string,
  options?: { showYear?: boolean; showMonth?: boolean; showDay?: boolean; showTime?: boolean },
) => {
  if (typeof date === "string") date = new Date(date);

  const jalaliDate = jalaali.toJalaali(date);
  const monthName = jalaaliMonths[jalaliDate.jm - 1];

  const parts = [];
  if (typeof options?.showDay === "undefined" || options?.showDay) parts.push(jalaliDate.jd);
  if (typeof options?.showMonth === "undefined" || options?.showMonth) parts.push(monthName);
  if (typeof options?.showYear === "undefined" || options?.showYear) parts.push(jalaliDate.jy);
  if (options?.showTime) {
    const time = `ساعت ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
    parts.push(time);
  }

  return parts.join(" ");
};

export const todayInJalaali = () => {
  const today = new Date();

  const jalaaliDate = jalaali.toJalaali(today);

  const daysOfWeek = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه", "شنبه"];

  const dayOfWeek = today.getDay();

  const formattedDate = `${daysOfWeek[dayOfWeek]} ${jalaaliDate.jd} ${jalaaliMonths[jalaaliDate.jm - 1]} ${jalaaliDate.jy}`;

  return formattedDate;
};

export const currentYearInJalaali = () => {
  const today = new Date();

  const jalaaliDate = jalaali.toJalaali(today);

  return jalaaliDate.jy.toString();
};

// Function to get the start of the current day (00:00:00)
export function getStartOfCurrentDay() {
  const now = new Date();
  const startOfCurrentDay = new Date(now);
  startOfCurrentDay.setHours(0, 0, 0, 0);
  return startOfCurrentDay;
}

// Function to get the start of the next day (00:00:00)
export function getStartOfNextDay() {
  const now = new Date();
  const startOfNextDay = new Date(now);
  startOfNextDay.setDate(now.getDate() + 1);
  startOfNextDay.setHours(0, 0, 0, 0);
  return startOfNextDay;
}

export const parseUrl = (url: string | undefined) => {
  if (!url) return;
  try {
    const urlObj = new URL(url);
    const params = new URLSearchParams(urlObj.search);
    const jsonObject: any = {};

    for (const [key, value] of params.entries()) {
      jsonObject[key] = value;
    }

    return jsonObject;
  } catch (error) {
    return url;
  }
};

export const groupProductsByCategory = (products: Product[]) => {
  const categorizedProducts = products?.reduce((acc: any, item) => {
    const categoryTitle = item.category?.title || "uncategorized";
    if (!acc[categoryTitle]) {
      acc[categoryTitle] = [];
    }
    acc[categoryTitle].push(item);
    return acc;
  }, {});

  const uncategorizedProducts = categorizedProducts["uncategorized"];
  delete categorizedProducts["uncategorized"];
  categorizedProducts["uncategorized"] = uncategorizedProducts;

  return categorizedProducts;
};

export function isValidIranianPhoneNumber(phone?: string): boolean {
  if (!phone) return false;
  const regex = /^09\d{9}$/;
  return regex.test(phone);
}

export function generateOTP(): string {
  const min = 1000;
  const max = 9999;
  return String(Math.floor(Math.random() * (max - min + 1)) + min);
}

export function generateTimeFromNow(milliseconds: number): Date {
  return new Date(Date.now() + milliseconds);
}

export function removeByKeyPaths<T>(obj: T, paths: string[]): void {
  paths.forEach((path) => {
    const keys = path.split(".");
    let current: any = obj;

    // Traverse the object to the second last key in the path
    for (let i = 0; i < keys.length - 1; i++) {
      if (!Object.prototype.hasOwnProperty.call(current, keys[i])) {
        return; // Path does not exist, exit early
      }
      current = current[keys[i]];
    }

    // Remove the key at the end of the path
    const lastKey = keys[keys.length - 1];
    if (Object.prototype.hasOwnProperty.call(current, lastKey)) {
      delete current[lastKey];
    }
  });
}

export function isValidInteger(value: any): value is number {
  return Number.isInteger(value) && value !== null && value !== Infinity && value !== -Infinity;
}

export function refresh() {
  location.reload();
}

export const formStepChangeTransition = (callback = () => {}, setFade: (fade: boolean) => void) => {
  setFade(true);
  setTimeout(() => {
    callback();
    setFade(false);
  }, 250);
};

export const faToEnDigits = (str: string): string => {
  const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const enDigits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return str.replace(/./g, (c) => enDigits[faDigits.indexOf(c)] || c);
};

export const deepTransformStrings = (data: unknown): unknown => {
  if (typeof data === "string") {
    return faToEnDigits(data);
  }

  if (Array.isArray(data)) {
    return data.map((item) => deepTransformStrings(item));
  }

  if (data && typeof data === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      result[key] = deepTransformStrings(value);
    }
    return result;
  }

  return data;
};

export const findUserRoleLabel = (value: string | undefined) => {
  if (!value) return "";
  const foundOption = userRolesOptions.find((option) => option.value === value);
  return foundOption ? foundOption.label : "";
};

export const isMobile = () => {
  return window.matchMedia("(max-width: 600px)").matches;
};

export const formatOtpTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export const generateRandomRefferingCode = () => {
  const nanoid = customAlphabet("1234567890abcdef", 6);
  return nanoid();
};

export const toSlug = (str = "") => str.replaceAll(" ", "-");

export const jalaliFormatWeekdayName: Formatters["formatWeekdayName"] = (day: Date) => {
  const weekDay = jalaliFormat(day, "i");
  const shortWeekDays: Record<string, string> = {
    "1": "د",
    "2": "س",
    "3": "چ",
    "4": "پ",
    "5": "ج",
    "6": "ش",
    "7": "ی",
  };
  return shortWeekDays[weekDay] || weekDay;
};

export const handleCopy = (
  text: string | null | undefined,
  setCopiedCode: (code: string | null) => void,
) => {
  if (!text) return;
  navigator.clipboard.writeText(text);
  setCopiedCode(text);
  setTimeout(() => setCopiedCode(null), 2000);
};

export const isFullyAuthenticatedAsUserL1 = (auth: AuthData | null) => {
  return !!(auth && auth?.user?.name && auth?.user?.lastName && auth?.user?.state);
};
