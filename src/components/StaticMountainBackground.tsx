"use client";

import Image from "next/image";

const StaticMountainBackground = () => {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-teal-900" />

      {/* Mountains */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 translate-y-12">
          <Image
            src="./mountains1.png"
            alt="Mountain background"
            fill
            className="object-cover scale-100"
            priority
            sizes="100vw"
            quality={100}
          />
        </div>
      </div>

      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
    </div>
  );
};

export default StaticMountainBackground;
