"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function GameFuelPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                Mountain Dew Game Fuel
              </span>
            </h1>
            <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto">
              The official energy drink of gamers. Experience the perfect blend
              of Mountain Dew flavor with advanced energy-boosting ingredients
              designed for gaming performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative h-[500px] w-full"
            >
              <Image
                src="/game-fuel.png"
                alt="Mountain Dew Game Fuel"
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-red-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm">
                <h2 className="text-2xl sm:text-3xl font-bold text-red-400 mb-4">
                  Gaming Performance
                </h2>
                <p className="text-white text-base sm:text-lg">
                  Mountain Dew Game Fuel is specially formulated with advanced
                  energy-boosting ingredients to help you stay focused and
                  perform at your best during gaming sessions.
                </p>
              </div>

              <div className="bg-red-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm">
                <h2 className="text-2xl sm:text-3xl font-bold text-red-400 mb-4">
                  Available Flavors
                </h2>
                <ul className="text-white space-y-2">
                  <li>• Original Game Fuel</li>
                  <li>• Cherry Burst</li>
                  <li>• Tropical Strike</li>
                  <li>• Charged Cherry</li>
                  <li>• Charged Raspberry</li>
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 sm:mt-16 text-center"
          >
            <Link
              href="/flavors"
              className="inline-block px-6 sm:px-10 py-3 sm:py-4 text-white font-bold text-base sm:text-lg rounded-full transition-all duration-500 bg-red-600 hover:bg-red-500 hover:scale-110 hover:shadow-[0_0_20px_rgba(220,38,38,0.5)]"
            >
              Return to Flavors
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
