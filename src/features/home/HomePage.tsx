import { Suspense } from "react";
import HeroSlider from "./components/HeroSlider";
import FeaturesBar from "./components/FeaturesBar";
import CategorySection from "./components/CategorySection";
import PromoBanners from "./components/PromoBanners";
import FeaturedProducts from "./components/FeaturedProducts";
import Newsletter from "./components/Newsletter";

function SectionSkeleton({ height = "h-40" }: { height?: string }) {
  return <div className={`${height} animate-pulse rounded-2xl bg-gray-100`} />;
}

export default function HomePage() {
  return (
    <main>
      <HeroSlider />
      <FeaturesBar />

      <div className="container mx-auto space-y-14 px-4 py-12">
        <Suspense fallback={<SectionSkeleton />}>
          <CategorySection />
        </Suspense>

        <PromoBanners />

        <Suspense fallback={<SectionSkeleton height="h-96" />}>
          <FeaturedProducts />
        </Suspense>

        <Newsletter />
      </div>
    </main>
  );
}