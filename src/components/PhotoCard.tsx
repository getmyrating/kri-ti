"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/config/profile";

export default function PhotoCard({ photo }: { photo: Photo }) {
  const [zoomed, setZoomed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setZoomed(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setZoomed(false), 400);
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative overflow-hidden aspect-square bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg transition-all duration-300 transform cursor-pointer ${
        zoomed ? "scale-[1.02] shadow-2xl" : "md:hover:scale-[1.02] md:hover:shadow-2xl"
      }`}
    >
      <img
        src={photo.url}
        alt={photo.alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 flex items-end">
        <div className="w-full p-4 transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300">
          <div className="space-y-1">
            {photo.caption && (
              <p className="text-white text-sm font-medium leading-tight">
                {photo.caption}
              </p>
            )}
            {photo.date && (
              <p className="text-white/80 text-xs">
                {new Date(photo.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="absolute top-4 right-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
          <svg
            className="w-4 h-4 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
