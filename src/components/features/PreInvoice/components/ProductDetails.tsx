import React from "react";

interface ProductDetailsProps {
  title: string;
  isLoading: boolean;
  onRemove: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ title, isLoading, onRemove }) => {
  return (
    <div>
      <div className="border border-primary text-sm mt-4" style={{ borderRadius: "0 0 10px 10px" }}>
        <div className="flex items-center justify-evenly my-2 pt-2 px-4">
          <div>متراژ {title} سازه شما :</div>
          <div>--- متر مربع</div>
        </div>
        <div className="flex items-center justify-evenly my-2 px-4">
          <div>قیمت بازار - ممکن :</div>
          <div>از ----</div>
          <div>تا ----</div>
        </div>
        <div
          className="bg-primary w-full mt-6 p-3 flex items-center justify-evenly"
          style={{ borderRadius: "0 0 10px 10px" }}
        >
          <div>میانگین هزینه متراژ شما :</div>
          <div>--.-- میلیون</div>
        </div>
      </div>
      <button
        onClick={onRemove}
        disabled={isLoading}
        className="flex items-center gap-3 mt-4 opacity-70"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 21C6.45 21 5.97917 20.8042 5.5875 20.4125C5.19583 20.0208 5 19.55 5 19V6H4V4H9V3H15V4H20V6H19V19C19 19.55 18.8042 20.0208 18.4125 20.4125C18.0208 20.8042 17.55 21 17 21H7ZM17 6H7V19H17V6ZM9 17H11V8H9V17ZM13 17H15V8H13V17Z"
            fill="#B7DBFF"
          />
        </svg>
        <div className="text-sm">حذف از پیش فاکتور</div>
      </button>
    </div>
  );
};

export default ProductDetails;
