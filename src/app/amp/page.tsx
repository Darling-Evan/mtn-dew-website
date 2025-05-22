"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MountainBackground from "@/components/MountainBackground";
import FlipCard from "@/components/FlipCard";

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

          <div className="grid grid-cols-1 gap-12">
            {amps.map((amp, index) => (
              <FlipCard
                key={amp.name}
                name={amp.name}
                image={amp.image}
                description={amp.description}
                didYouKnow={amp.didYouKnow}
                textColor={amp.textColor}
                borderColor="border-blue-400/20"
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
              className="text-blue-400/70 text-center"
            >
              mountain dew amp - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
