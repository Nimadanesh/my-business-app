import { Product } from "@/payload-types";
export interface OrderItem {
  product: Product;
  colorName: string;
  colorValue: string;
  thickness: number;
  count: number;
  length: number;
  descriptions?: string;
  announcedPrice?: number;
  totalLength?: number;
  price?: number;
}

export interface OnlineFormState {
  items: OrderItem[];
  currentStep: "select-material" | "enter-details" | "summary";
}

export interface OnlineFormContextType {
  state: OnlineFormState;
  addItem: (item: OrderItem) => void;
  removeItem: (index: number) => void;
  updateItem: (index: number, item: OrderItem) => void;
  setStep: (step: OnlineFormState["currentStep"]) => void;
}
