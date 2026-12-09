"use client";

import { motion } from "framer-motion";
import SiteImage from "@/components/SiteImage";
import Link from "next/link";
import { useState, type ReactNode } from "react";

interface FlipCardProps {
  name: string;
  image: string;
  description: string;
  didYouKnow: string;
  textColor: string;
  borderColor: string;
  index: number;
  isPriority?: boolean;
  link?: string;
  extra?: ReactNode;
}

export default function FlipCard({
  name,
  image,
  description,
  didYouKnow,
  textColor,
  borderColor,
  index,
  isPriority = false,
  link,
  extra,
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <motion.div
      initial={index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.3,
        delay: index === 0 ? 0 : Math.min(index * 0.05, 0.4),
      }}
      className={`bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border ${borderColor}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
        <div
          className="relative h-[300px] sm:h-[400px] w-full cursor-pointer perspective-1000"
          onClick={() => setIsFlipped((prev) => !prev)}
          role="button"
          aria-expanded={isFlipped}
          aria-label={`Flip ${name} card to ${isFlipped ? "front" : "back"}`}
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative w-full h-full preserve-3d"
          >
            <div
              className="absolute w-full h-full backface-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <SiteImage
                src={image}
                alt={name}
                fill
                className="object-contain"
                priority={isPriority}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div
              className="absolute w-full h-full backface-hidden bg-black/40 p-6 sm:p-8 rounded-xl"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <h3 className="text-xl sm:text-2xl font-bold text-lime-400 mb-4">
                Fun Facts
              </h3>
              <p className="text-white text-base sm:text-lg">{didYouKnow}</p>
            </div>
          </motion.div>
        </div>

        <div>
          {link ? (
            <Link href={link}>
              <h2
                className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${textColor} text-center hover:opacity-60 transition-opacity`}
              >
                {name}
              </h2>
            </Link>
          ) : (
            <h2
              className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${textColor} text-center`}
            >
              {name}
            </h2>
          )}
          {extra}
          <p className="text-gray-300 text-base sm:text-lg text-center">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
