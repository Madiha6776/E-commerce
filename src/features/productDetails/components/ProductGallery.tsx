"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-50">
        <Image src={active} alt={title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-contain" priority />
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto">
        {images.map((img) => (
          <button
            key={img}
            onClick={() => setActive(img)}
            className={cn(
              "relative size-20 shrink-0 overflow-hidden rounded-md border-2 bg-gray-50 transition",
              active === img ? "border-gray-700" : "border-transparent hover:border-gray-300"
            )}
          >
            <Image src={img} alt={title} fill sizes="80px" className="object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}