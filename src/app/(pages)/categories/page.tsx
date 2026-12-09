import Loading from "@/components/ui/Loading";
import Categories from "@/features/categories/components/Categories";
import { Suspense } from "react";

export default function CategoriesPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Categories />
    </Suspense>
  );
}