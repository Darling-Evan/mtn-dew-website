"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MountainBackground from "@/components/MountainBackground";
import FlipCard from "@/components/FlipCard";

const riseEnergies = [
  {
    name: "Berry Blitz",
    description:
      "Berry Blitz was a Mountain Dew Energy flavor released in March 2021 as a part of the initial lineup of the original six flavors. It was discontinued in December 2021.",
    image: "./berryblitzrise.png",
    textColor: "text-purple-400",
    didYouKnow:
      "Was honestly one of the best flavors for this lineup of dews, it was really good. But holy caffeine. Also sad it is now unavailable.",
  },
];

export default function RiseEnergyPage() {
  return (
    <div className="min-h-screen relative">
      <MountainBackground />
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
          <div className="flex justify-center mb-8">
            <div className="relative w-96 h-48">
              <Image
                src="./mtndewriselogo.png"
                alt="Rise Energy Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
            <span className="text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.8)] drop-shadow-[0_0_30px_rgba(192,132,252,0.6)]">
              Mountain Dew Rise Energy
            </span>
          </h1>

          <div className="grid grid-cols-1 gap-12">
            {riseEnergies.map((riseEnergy, index) => (
              <FlipCard
                key={riseEnergy.name}
                name={riseEnergy.name}
                image={riseEnergy.image}
                description={riseEnergy.description}
                didYouKnow={riseEnergy.didYouKnow}
                textColor={riseEnergy.textColor}
                borderColor="border-purple-400/20"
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
              className="text-purple-400/70 text-center"
            >
              mountain dew rise energy - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
