import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="absolute z-50 top-0 bottom-0 left-0 right-0 bg-gray-300 flex justify-center items-center">
      <LoaderCircle color="white" className="animate-spin duration-500" size={80} />
    </div>
  );
}