"use client";

import { motion } from "framer-motion";
import SiteImage from "@/components/SiteImage";
import type { ReactNode } from "react";
import FlipCard from "@/components/FlipCard";
import MountainBackground from "@/components/MountainBackground";
import type { CatalogItem } from "@/types/catalog";

type CatalogPageProps = {
  items: CatalogItem[];
  title: string;
  titleClassName: string;
  logoSrc: string;
  logoAlt: string;
  logoClassName?: string;
  borderColor: string;
  footerHint?: string;
  footerClassName?: string;
  headerExtra?: ReactNode;
  cardExtra?: ReactNode;
  showBackground?: boolean;
};

export default function CatalogPage({
  items,
  title,
  titleClassName,
  logoSrc,
  logoAlt,
  logoClassName = "relative w-48 h-48",
  borderColor,
  footerHint,
  footerClassName,
  headerExtra,
  cardExtra,
  showBackground = true,
}: CatalogPageProps) {
  return (
    <div className="min-h-screen relative bg-black">
      {showBackground && <MountainBackground />}
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
          <div className="flex justify-center mb-8">
            {headerExtra ?? (
              <div className={logoClassName}>
                <SiteImage
                  src={logoSrc}
                  alt={logoAlt}
                  fill
                  sizes="192px"
                  className="object-contain"
                  priority
                />
              </div>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            <span className={titleClassName}>{title}</span>
          </h1>

          <div className="grid grid-cols-1 gap-12">
            {items.map((item, index) => (
              <FlipCard
                key={item.name}
                name={item.name}
                image={item.image}
                description={item.description}
                didYouKnow={item.didYouKnow}
                textColor={item.textColor}
                borderColor={borderColor}
                index={index}
                isPriority={index < 2}
                link={item.link}
                extra={cardExtra}
              />
            ))}
          </div>

          {footerHint ? (
            <div className="mt-32">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`text-center ${footerClassName ?? ""}`}
              >
                {footerHint}
              </motion.div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
