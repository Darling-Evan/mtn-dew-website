"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const MountainBackground = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate scale based on scroll position
  // Start at 1.5 and decrease as you scroll
  const scale = 1.5 - scrollY * 0.00009;

  return (
    <div className="fixed inset-0 -z-10">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-teal-900" />

      {/* Mountains with zoom effect */}
      <div className="fixed inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            transition: "transform 0.1s ease-out",
          }}
        >
          <Image
            src="/mountains.png"
            alt="Mountain background"
            fill
            className="object-cover"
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

export default MountainBackground;
