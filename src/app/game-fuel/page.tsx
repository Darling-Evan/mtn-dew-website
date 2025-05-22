"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MountainBackground from "@/components/MountainBackground";
import FlipCard from "@/components/FlipCard";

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

          <div className="grid grid-cols-1 gap-12">
            {gameFuels.map((gameFuel, index) => (
              <FlipCard
                key={gameFuel.name}
                name={gameFuel.name}
                image={gameFuel.image}
                description={gameFuel.description}
                didYouKnow={gameFuel.didYouKnow}
                textColor={gameFuel.textColor}
                borderColor="border-red-400/20"
                index={index}
                isPriority={index < 2}
              />
            ))}
          </div>

          {/* Bottom spacing and hint */}
          <div className="mt-32">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-red-400/70 text-center"
            >
              mountain dew game fuel - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
