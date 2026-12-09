import Loading from "@/components/ui/Loading";
import Brands from "@/features/brands/components/Brands";
import { Suspense } from "react";

export default function BrandsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Brands />
    </Suspense>
  );
}