"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MountainBackground from "@/components/MountainBackground";
import FlipCard from "@/components/FlipCard";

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

          <div className="grid grid-cols-1 gap-12">
            {kickstarts.map((kickstart, index) => (
              <FlipCard
                key={kickstart.name}
                name={kickstart.name}
                image={kickstart.image}
                description={kickstart.description}
                didYouKnow={kickstart.didYouKnow}
                textColor={kickstart.textColor}
                borderColor="border-orange-400/20"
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
              className="text-orange-400/70 text-center"
            >
              mountain dew kickstart - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
