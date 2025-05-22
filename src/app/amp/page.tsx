"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import Link from "next/link";
import MountainBackground from "@/components/MountainBackground";

const amps = [
  {
    name: "Original AMP",
    description:
      "The original energy drink from Mountain Dew, still available. Experience the bold charge and citrus flavor of original MTN DEW AMP.",
    image: "./mtndew-amporiginal.png",
    textColor: "text-lime-400",
    didYouKnow:
      "Available in 16oz cans. Single Serve can. It tastes ehhh not the greatest.",
  },
  {
    name: "Cherry Blast AMP",
    description:
      "The bold charge of original MTN DEW AMP, now with a cherry flavor. I think this flavor was okay, but now discontinued.",
    image: "./ampcherry.png",
    textColor: "text-red-400",
    didYouKnow: "Unavailable. Sad, it was decent.",
  },
];

export default function AMPPage() {
  const [flippedStates, setFlippedStates] = useState<Record<string, boolean>>(
    {}
  );

  const toggleFlip = useMemo(
    () => (ampName: string) => {
      setFlippedStates((prev) => ({
        ...prev,
        [ampName]: !prev[ampName],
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
                src="./amplogo.png"
                alt="AMP Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            <span className="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.8)] drop-shadow-[0_0_30px_rgba(96,165,250,0.6)]">
              Mountain Dew AMP
            </span>
          </h1>

          <div className="space-y-8">
            {amps.map((amp, index) => (
              <motion.div
                key={amp.name}
                initial={
                  index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.3,
                  delay: index === 0 ? 0 : index * 0.05,
                }}
                className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-blue-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
                  {/* Image Section */}
                  <div
                    className="relative h-[300px] sm:h-[400px] w-full cursor-pointer perspective-1000"
                    onClick={() => toggleFlip(amp.name)}
                  >
                    <motion.div
                      animate={{
                        rotateY: flippedStates[amp.name] ? 180 : 0,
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
                          src={amp.image}
                          alt={amp.name}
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
                        <h3 className="text-xl sm:text-2xl font-bold text-blue-400 mb-4">
                          Fun Facts
                        </h3>
                        <p className="text-white text-base sm:text-lg">
                          {amp.didYouKnow}
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div>
                    <h2
                      className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${amp.textColor} text-center`}
                    >
                      {amp.name}
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg text-center">
                      {amp.description}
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
