import { Star, StarHalf } from "lucide-react";

export function calcRate(rate: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const star = i + 1;

    // نجمة كاملة
    if (rate >= star)
      return <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />;

    // نص نجمة
    if (rate >= star - 0.5)
      return (
        <span key={i} className="relative inline-block size-4">
          <Star className="absolute size-4 text-gray-300" />
          <StarHalf className="absolute size-4 fill-yellow-400 text-yellow-400" />
        </span>
      );

    // نجمة فاضية
    return <Star key={i} className="size-4 text-gray-300" />;
  });
}