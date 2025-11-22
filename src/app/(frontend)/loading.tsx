import { Spinner } from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <div className="w-full h-screen flex justify-center text-center align-middle items-center">
      <div className="flex justify-center items-center gap-3 flex-col">
        <Spinner />
        <p>لطفا شکیبا باشید...</p>
      </div>
    </div>
  );
}
