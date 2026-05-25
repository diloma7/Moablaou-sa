"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [selected, setSelected] = useState(images[0]);

  return (
    <div>
      {/* Main Image */}
      <div className="relative w-full h-100 mb-4">
        <Image
          src={selected}
          alt={productName}
          fill
          className="object-cover rounded-xl"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative w-20 h-20 cursor-pointer border rounded ${
              selected === img ? "border-primary" : ""
            }`}
            onClick={() => setSelected(img)}
          >
            <Image
              src={img}
              alt={`${productName} thumbnail ${i + 1}`}
              fill
              className="object-cover rounded"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
