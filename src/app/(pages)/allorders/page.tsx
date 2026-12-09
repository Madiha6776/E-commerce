import { Suspense } from "react";
import Loading from "@/components/ui/Loading";
import OrdersCom from "@/features/orders/components/OrdersCom";

export default function AllOrdersPage() {
  return (
    <Suspense fallback={<Loading />}>
      <OrdersCom />
    </Suspense>
  );
}