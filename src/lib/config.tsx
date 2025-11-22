// configuration for both back and frontend

export const defaults = {
  title: "",
  description: "",
};

export const features = [
  {
    // icon: <IconMoneyWithdrawal />,
    title: "پیش فاکتور آنلاین",
    description: "تمامی مصالح و وسایل مورد نیاز پوشش سازه شما",
    slug: "pre-invoice",
  },
  {
    // icon: <IconMoneyConvert />,
    title: "اتاق معاملات  - فروش ویژه ",
    description: "مناسب همکاران فروش و پروژه های بزرگ",
    slug: "amazing-offers/auth",
  },
  {
    // icon: <IconFolderEdit />,
    title: "فرم سفارش آنلاین",
    description: "مناسب تیم های نصب پانل و زیر سازی",
    slug: "order-form/auth",
  },
];

export const ENV = process.env.NEXT_PUBLIC_ENV;

const checkExpiry = ({ till }: { till?: string } = {}) => {
  if (till) {
    const today = new Date();
    const expiryDate = new Date(till);
    if (today > expiryDate) return false;
  }
  return true;
};

export const isDev = ({ till }: { till?: string } = {}) =>
  checkExpiry({ till }) && ENV === "development";

export const isStaging = ({ till }: { till?: string } = {}) =>
  checkExpiry({ till }) && ENV === "staging";

export const isProd = ({ till }: { till?: string } = {}) =>
  checkExpiry({ till }) && ENV === "production";

export const otpLength = 4;

export const times = {
  otpWait: {
    get sec() {
      return 60;
    },
    get ms() {
      return this.sec * 1000;
    },
  },
};

export const ceilingPanel = {
  title: "سقفی",
  id: "67d96962f26571eef20faa44", // TODO
};
export const wallPanel = {
  title: "دیواری",
  id: "67d96984f26571eef20fab22", // TODO
};

export const whereItStandsOptions = [
  {
    label: "سقف",
    value: "roof",
  },
  {
    label: "دیوار",
    value: "wall",
  },
];

export const shippingMethodOptions = [
  {
    label: "ارسال توسط کارخانه",
    value: "factory",
    desc: "ارسال توسط کارخانه به آدرس مشتری انجام می شود",
  },
  {
    label: "دریافت توسط مشتری",
    value: "customer",
    desc: "دریافت بار از کارخانه توسط مشتری انجام می شود",
  },
];

export const countUnitOptions = [
  {
    label: "عدد",
    value: "number",
  },
  {
    label: "طاقه",
    value: "vault",
  },
  {
    label: "بسته",
    value: "box",
  },
];

export const states = [
  {
    label: "آذربایجان شرقی",
    value: "آذربایجان شرقی",
  },
  {
    label: "آذربایجان غربی",
    value: "آذربایجان غربی",
  },
  {
    label: "اردبیل",
    value: "اردبیل",
  },
  {
    label: "اصفهان",
    value: "اصفهان",
  },
  {
    label: "البرز",
    value: "البرز",
  },
  {
    label: "ایلام",
    value: "ایلام",
  },
  {
    label: "بوشهر",
    value: "بوشهر",
  },
  {
    label: "تهران",
    value: "تهران",
  },
  {
    label: "چهارمحال و بختیاری",
    value: "چهارمحال و بختیاری",
  },
  {
    label: "خراسان جنوبی",
    value: "خراسان جنوبی",
  },
  {
    label: "خراسان رضوی",
    value: "خراسان رضوی",
  },
  {
    label: "خراسان شمالی",
    value: "خراسان شمالی",
  },
  {
    label: "خوزستان",
    value: "خوزستان",
  },
  {
    label: "زنجان",
    value: "زنجان",
  },
  {
    label: "سمنان",
    value: "سمنان",
  },
  {
    label: "سیستان و بلوچستان",
    value: "سیستان و بلوچستان",
  },
  {
    label: "فارس",
    value: "فارس",
  },
  {
    label: "قزوین",
    value: "قزوین",
  },
  {
    label: "قم",
    value: "قم",
  },
  {
    label: "کردستان",
    value: "کردستان",
  },
  {
    label: "کرمان",
    value: "کرمان",
  },
  {
    label: "کرمانشاه",
    value: "کرمانشاه",
  },
  {
    label: "کهگیلویه وبویراحمد",
    value: "کهگیلویه وبویراحمد",
  },
  {
    label: "گلستان",
    value: "گلستان",
  },
  {
    label: "گیلان",
    value: "گیلان",
  },
  {
    label: "لرستان",
    value: "لرستان",
  },
  {
    label: "مازندران",
    value: "مازندران",
  },
  {
    label: "مرکزی",
    value: "مرکزی",
  },
  {
    label: "هرمزگان",
    value: "هرمزگان",
  },
  {
    label: "همدان",
    value: "همدان",
  },
  {
    label: "یزد",
    value: "یزد",
  },
];

export const userRolesOptions = [
  {
    label: "توسعه دهنده",
    value: "developer",
  },
  {
    label: "مدیر کل",
    value: "super-admin",
  },
  {
    label: "مدیر سطح ۲",
    value: "admin-l2",
  },
  {
    label: "مدیر سطح ۱",
    value: "admin-l1",
  },

  {
    label: "کاربر سطح ۲",
    value: "user-l2",
  },
  {
    label: "کاربر سطح ۱",
    value: "user-l1",
  },
];

export const roles = {
  developer: "developer",
  superAdmin: "super-admin",
  adminL2: "admin-l2",
  adminL1: "admin-l1",
  userL2: "user-l2",
  userL1: "user-l1",
};
export const amazingOfferInvoiceStates = [
  {
    label: "سفارش باز", // پرداخت موفق بیعانه
    value: "open",
  },
  {
    label: "تسویه شده", // پرداخت کامل
    value: "settled",
  },
  {
    label: "ارسال شده",
    value: "sent",
  },
];

export const amazingOfferOrderStates = [
  {
    label: "در انتظار خرید",
    value: "pending",
  },
  {
    label: "در انتظار پرداخت",
    value: "pending-payment",
  },
  {
    label: "خطا در پرداخت",
    value: "payment-error",
  },
  ...amazingOfferInvoiceStates,
];

export const orderFormOrderStates = [
  {
    label: "در انتظار استعلام",
    value: "wating-for-answer",
  },
  {
    label: "پاسخ داده شده",
    value: "answered",
  },
  {
    label: "در صف تولید",
    value: "in-production-line",
  },
  {
    label: "تولید شده",
    value: "production-completed",
  },
  {
    label: "بارگیری شده",
    value: "loaded",
  },
];

export const customStateOptions = [
  {
    label: "ارسال شده",
    value: "sent",
  },
  {
    label: "پاسخ داده شده",
    value: "answered",
  },
];
