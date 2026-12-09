import { Suspense } from "react";
import Loading from "@/components/ui/Loading";
import CategoryDetailsCom from "@/features/categories/components/CategoryDetailsCom";

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<Loading />}>
      <CategoryDetailsCom params={params} />
    </Suspense>
  );
}