"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import Link from "next/link";
import MountainBackground from "@/components/MountainBackground";

const kickstarts = [
  {
    name: "Orange Citrus",
    description:
      "A refreshing blend of orange and citrus flavors to kickstart your day,  with real fruit juice.",
    image: "./kickstartorangecitrus.png",
    textColor: "text-orange-400",
    didYouKnow: "Available in 16oz cans. Single Serve can.",
  },
  {
    name: "Fruit Punch",
    description:
      "A bold and fruity punch flavor that energizes your morning,  with real fruit juice.",
    image: "./kickstartfruitpunch.png",
    textColor: "text-red-400",
    didYouKnow: "Available in 16oz cans. Single Serve can.",
  },
  {
    name: "Black Cherry",
    description:
      "A rich and bold black cherry flavor to power your day,  with real fruit juice.",
    image: "./kickstartblackcherry.png",
    textColor: "text-purple-400",
    didYouKnow: "Available in 16oz cans. Single Serve can.",
  },
  {
    name: "Pineapple Orange Mango",
    description:
      "A tropical blend of pineapple, orange, and mango flavors,  with real fruit juice.",
    image: "./kickstartpineappleorangemango.png",
    textColor: "text-yellow-400",
    didYouKnow: "Available in 16oz cans. Single Serve can.",
  },
];

export default function KickstartPage() {
  const [flippedStates, setFlippedStates] = useState<Record<string, boolean>>(
    {}
  );

  const toggleFlip = useMemo(
    () => (kickstartName: string) => {
      setFlippedStates((prev) => ({
        ...prev,
        [kickstartName]: !prev[kickstartName],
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
                src="./kickstartlogo.png"
                alt="Kickstart Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            <span className="text-orange-400 drop-shadow-[0_0_15px_rgba(251,146,60,0.8)] drop-shadow-[0_0_30px_rgba(251,146,60,0.6)]">
              Mountain Dew Kickstart
            </span>
          </h1>

          <div className="space-y-8">
            {kickstarts.map((kickstart, index) => (
              <motion.div
                key={kickstart.name}
                initial={
                  index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.3,
                  delay: index === 0 ? 0 : index * 0.05,
                }}
                className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-orange-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
                  {/* Image Section */}
                  <div
                    className="relative h-[300px] sm:h-[400px] w-full cursor-pointer perspective-1000"
                    onClick={() => toggleFlip(kickstart.name)}
                  >
                    <motion.div
                      animate={{
                        rotateY: flippedStates[kickstart.name] ? 180 : 0,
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
                          src={kickstart.image}
                          alt={kickstart.name}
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
                        <h3 className="text-xl sm:text-2xl font-bold text-orange-400 mb-4">
                          Fun Facts
                        </h3>
                        <p className="text-white text-base sm:text-lg">
                          {kickstart.didYouKnow}
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div>
                    <h2
                      className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${kickstart.textColor} text-center`}
                    >
                      {kickstart.name}
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg text-center">
                      {kickstart.description}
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
