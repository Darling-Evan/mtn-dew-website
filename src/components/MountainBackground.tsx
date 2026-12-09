"use client";

import { useEffect, useRef } from "react";
import SiteImage from "@/components/SiteImage";
import { siteAssetPath } from "@/lib/site";

type MountainBackgroundProps = {
  parallax?: boolean;
  showGradients?: boolean;
};

const MountainBackground = ({
  parallax = true,
  showGradients = true,
}: MountainBackgroundProps) => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!parallax) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scale = Math.max(2 - window.scrollY * 0.00005, 1.5);
        if (layerRef.current) {
          layerRef.current.style.transform = `scale(${scale})`;
        }
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [parallax]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {showGradients && (
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-teal-900" />
      )}

      <div className="fixed inset-0 opacity-30">
        <div
          ref={layerRef}
          className={`absolute inset-0 ${parallax ? "origin-center" : "translate-y-12"}`}
          style={parallax ? { transform: "scale(2)" } : undefined}
        >
          <picture>
            {parallax && (
              <source
                media="(max-width: 767px) and (max-height: 960px)"
                srcSet={siteAssetPath("/optimized/mountains-mobile.webp")}
              />
            )}
            <SiteImage
              src={parallax ? "/optimized/mountains-desktop.webp" : "/mountains1.png"}
              alt=""
              fill
              className="object-cover"
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
            />
          </picture>
        </div>
      </div>

      {showGradients && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
      )}
    </div>
  );
};

export default MountainBackground;
