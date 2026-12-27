"use client";

import React from "react";
import Image from "next/image";
import { Expand, ExternalLink } from "lucide-react";
import { OFFICIAL_GALLERY_PHOTOS } from "@/data/portalData";

interface OfficialGallerySectionProps {
  onSelectPhoto: (index: number) => void;
}

export default function OfficialGallerySection({
  onSelectPhoto,
}: OfficialGallerySectionProps) {
  return (
    <section
      id="official-gallery"
      aria-label="Official TTD Photo Gallery"
      className="w-full bg-white py-10 sm:py-14 border-t border-[#dec6b0] scroll-mt-24"
    >
      <div className="ttd-shell space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b-2 border-[#c74a02]">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#7b0406]">
              Photo Gallery — Tirumala Temple &amp; Brahmotsavam Archives
            </h2>
            <p className="text-xs sm:text-sm text-[#524134] mt-0.5">
              Authentic temple, Vahana Seva, and pilgrim photographs sourced
              directly from tirumala.org &amp; news.tirumala.org.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <a
              href="https://www.tirumala.org/PhotoGallery1.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#dec6b0] bg-[#fdf7f0] hover:bg-[#c74a02] hover:text-white text-[#7b0406] font-semibold transition-colors"
            >
              <span>Past - Present</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.tirumala.org/UniqueAlbumImages.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#dec6b0] bg-[#fdf7f0] hover:bg-[#c74a02] hover:text-white text-[#7b0406] font-semibold transition-colors"
            >
              <span>Unique Albums</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.tirumala.org/SrinivasaKalyanam.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#dec6b0] bg-[#fdf7f0] hover:bg-[#c74a02] hover:text-white text-[#7b0406] font-semibold transition-colors"
            >
              <span>Srinivasa Kalyanam</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Clean Authentic Archive Grid: Respecting Native 2:3 & 3:2 Ratios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {OFFICIAL_GALLERY_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(idx)}
              aria-label={`Enlarge photograph: ${photo.title}`}
              className="group bg-[#fdf8f2] border border-[#dec6b0] hover:border-[#c74a02] rounded-md overflow-hidden text-left shadow-xs transition-colors flex flex-col cursor-pointer"
            >
              <div
                className={`relative w-full overflow-hidden bg-[#1a0f0a] ${
                  photo.aspect === "2/3" ? "aspect-[3/4]" : "aspect-[3/2]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover ${
                    photo.aspect === "2/3" ? "object-top" : "object-center"
                  } group-hover:scale-105 transition-transform duration-500`}
                />
                <span className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/55 text-[#f5dfb1] flex items-center justify-center opacity-85 group-hover:opacity-100">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-3.5 mt-auto border-t border-[#ebd7c4]">
                <h3 className="font-serif text-sm font-bold text-[#7b0406] group-hover:text-[#c74a02] leading-snug">
                  {photo.title}
                </h3>
                <p className="text-[11px] text-[#524134] mt-0.5 line-clamp-1">
                  {photo.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
