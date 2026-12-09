"use client";

import { motion } from "framer-motion";
import SiteImage from "@/components/SiteImage";
import Link from "next/link";
import DriftField from "@/components/DriftField";
import MountainBackground from "@/components/MountainBackground";
import TwinkleField from "@/components/TwinkleField";

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

export default function PitchBlackPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-black to-teal-900 relative isolate overflow-hidden">
      <MountainBackground showGradients={false} />
      <div className="absolute top-4 right-4 z-20 text-green-400 text-sm font-mono">
        secret webpage (1/5)
      </div>

      <div className="absolute inset-0">
        <DriftField src="/pitchblack_bottle.png" salt={1} />
        <TwinkleField count={36} salt={7} />
        <TwinkleField
          count={10}
          salt={11}
          minSize={4}
          maxSize={6}
          glow="0 0 10px 2px rgba(255, 255, 255, 0.5)"
        />
        <TwinkleField
          count={5}
          salt={15}
          variant="shoot"
          minSize={3}
          maxSize={4}
          glow="0 0 5px 1px rgba(255, 255, 255, 0.5)"
        />
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl w-full bg-black/50 backdrop-blur-lg rounded-2xl p-6 sm:p-12 border border-purple-500/30"
        >
          <div className="text-center mb-8 sm:mb-16">
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.8)] drop-shadow-[0_0_30px_rgba(192,132,252,0.6)]"
              variants={floatingAnimation}
              initial="initial"
              animate="animate"
            >
              Pitch Black
            </motion.h1>
            <p className="text-xl sm:text-2xl text-green-400/80">
              The Dark Side of Mountain Dew
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            <div className="relative h-[400px] sm:h-[500px] md:h-[600px]">
              <SiteImage
                src="/mtndew_pitchblack_goated.png"
                alt="Pitch Black Mountain Dew"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="space-y-6 sm:space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-purple-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-4 sm:mb-6">
                  The Legend
                </h2>
                <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
                  Pitch Black is not just a flavor - it&apos;s a legend in the
                  Mountain Dew universe. This dark citrus punch variant has
                  captured the hearts of Dew fans worldwide with its mysterious
                  and bold taste.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-purple-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-4 sm:mb-6">
                  Current Status
                </h2>
                <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
                  Recently, it made a brief return for a limited-time release in
                  January 2023. Currently, since October 2024, Pitch Black is a
                  Franchise Exclusive flavor, only available at 7-Eleven,
                  Speedway, and Stripes gas stations. It has stopped production
                  though, and is no longer available. Sadge.
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 sm:mt-16 text-center"
          >
            <Link
              href="/flavors"
              className="inline-block px-6 sm:px-10 py-3 sm:py-4 text-white font-bold text-base sm:text-lg rounded-full transition-all duration-500 bg-purple-600 hover:bg-purple-500 hover:scale-110 hover:shadow-[0_0_20px_rgba(147,51,234,0.5)]"
            >
              Return to Flavors
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
