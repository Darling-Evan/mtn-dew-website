"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import Link from "next/link";
import MountainBackground from "@/components/MountainBackground";

const gameFuels = [
  {
    name: "Original Game Fuel",
    description:
      "The ultimate gaming companion with a perfect blend of energy and flavor. The picture was for the MW3 promotion they did in 2011. So goated, and amazing. The flavors were Citrus Cherry (red) and Tropical (green).",
    image: "./originalgamefuelflavors.png",
    textColor: "text-lime-400",
    didYouKnow:
      "The original Game Fuel promotion was at first a series partner with 2005s Every10Minutes and 2006s DirecTVs Championship Gaming Series with Xbox 360. It was rebranded in Fall 2007 when there were recurring releases of promotional Game Fuel branded flavors of Mountain Dew to coincide with new video game releases, earn prizes, and promotional material, which continued until 2017 before resuming in 2023.",
  },
];

export default function GameFuelPage() {
  const [flippedStates, setFlippedStates] = useState<Record<string, boolean>>(
    {}
  );

  const toggleFlip = useMemo(
    () => (gameFuelName: string) => {
      setFlippedStates((prev) => ({
        ...prev,
        [gameFuelName]: !prev[gameFuelName],
      }));
    },
    []
  );

  return (
    <div className="min-h-screen relative">
      <MountainBackground />
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
          <div className="flex justify-center mb-8">
            <div className="relative w-96 h-48">
              <Image
                src="./gamefuellogo.png"
                alt="Game Fuel Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            <span className="text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.8)] drop-shadow-[0_0_30px_rgba(248,113,113,0.6)]">
              Mountain Dew Game Fuel
            </span>
          </h1>

          <div className="space-y-8">
            {gameFuels.map((gameFuel, index) => (
              <motion.div
                key={gameFuel.name}
                initial={
                  index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.3,
                  delay: index === 0 ? 0 : index * 0.05,
                }}
                className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-red-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
                  {/* Image Section */}
                  <div
                    className="relative h-[300px] sm:h-[400px] w-full cursor-pointer perspective-1000"
                    onClick={() => toggleFlip(gameFuel.name)}
                  >
                    <motion.div
                      animate={{
                        rotateY: flippedStates[gameFuel.name] ? 180 : 0,
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="relative w-full h-full preserve-3d"
                    >
                      {/* Front of card */}
                      <motion.div
                        className="absolute w-full h-full backface-hidden"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <Image
                          src={gameFuel.image}
                          alt={gameFuel.name}
                          fill
                          className="object-contain"
                          priority={index < 2}
                          loading={index < 2 ? "eager" : "lazy"}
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
                        <h3 className="text-xl sm:text-2xl font-bold text-red-400 mb-4">
                          Fun Facts
                        </h3>
                        <p className="text-white text-base sm:text-lg">
                          {gameFuel.didYouKnow}
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div>
                    <h2
                      className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${gameFuel.textColor} text-center`}
                    >
                      {gameFuel.name}
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg text-center">
                      {gameFuel.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lime-400 text-lg italic">
              More flavors to come!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
