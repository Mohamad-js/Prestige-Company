"use client";

import Image from "next/image";

type GalleryImage = {
   name: string;
   alt: string;
};

type ImageGalleryProps = {
   images: readonly GalleryImage[];
   basePath: string;
};

export default function ImageGallery({ images, basePath }: ImageGalleryProps) {
   return (
      <ul className="flex w-full flex-wrap items-start justify-center gap-4 py-4 sm:gap-6">
         {images.map((image) => (
            <li key={image.name} className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-md bg-gray-100 shadow-sm sm:w-40">
               <Image
                  src={`${basePath}/${encodeURIComponent(image.name)}.jpg`}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 128px, 160px"
                  className="object-contain"
               />
            </li>
         ))}
      </ul>
   );
}
