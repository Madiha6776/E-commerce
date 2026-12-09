"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function GetImgSrcCom({ cover, imgs }: { cover: string; imgs: string[] }) {
  const [imgSrc, setImgSrc] = useState(cover);

  function getImgSrc(src: string) {
    setImgSrc(src);
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-gray-50">
        <AnimatePresence mode="wait">
          <motion.div
            key={imgSrc}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src={imgSrc}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {imgs.map((img) => (
          <button
            key={img}
            onClick={() => getImgSrc(img)}
            className={`relative aspect-square overflow-hidden rounded-md border-2 transition ${
              imgSrc === img ? "border-gray-700" : "border-transparent hover:border-gray-300"
            }`}
          >
            <Image src={img} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}