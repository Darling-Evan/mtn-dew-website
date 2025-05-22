"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsFlipped(!isFlipped);
    }
  };

  const cardContent = (
    <motion.div
      initial={index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.3,
        delay: index === 0 ? 0 : index * 0.05,
      }}
      className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-lime-400/20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
        {/* Image Section */}
        <div
          className="relative h-[300px] sm:h-[400px] w-full cursor-pointer perspective-1000"
          onClick={() => setIsFlipped(!isFlipped)}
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
            {/* Front of card */}
            <motion.div
              className="absolute w-full h-full backface-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <Image
                src={image}
                alt={name}
                fill
                className="object-contain"
                priority={isPriority}
                loading={isPriority ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={75}
              />
            </motion.div>

            {/* Back of card */}
            <motion.div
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
            </motion.div>
          </motion.div>
        </div>

        {/* Content Section */}
        <div>
          {link ? (
            <Link href={link}>
              <h2
                className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${textColor} text-center hover:opacity-60 transition-opacity cursor-pointer`}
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
          <p className="text-gray-300 text-base sm:text-lg text-center">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );

  return cardContent;
}
