"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function RiseEnergyPage() {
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
                Mountain Dew Rise Energy
              </span>
            </h1>
            <p className="text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto">
              Rise above with Mountain Dew's premium energy drink. Experience
              the perfect blend of bold flavors and energy-boosting ingredients.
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
                src="/rise-energy.png"
                alt="Mountain Dew Rise Energy"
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
              <div className="bg-purple-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm">
                <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-4">
                  Premium Energy
                </h2>
                <p className="text-white text-base sm:text-lg">
                  Mountain Dew Rise Energy combines premium ingredients with
                  bold flavors to give you the energy boost you need to rise
                  above.
                </p>
              </div>

              <div className="bg-purple-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm">
                <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-4">
                  Available Flavors
                </h2>
                <ul className="text-white space-y-2">
                  <li>• Berry Blitz</li>
                  <li>• Tropical Sunrise</li>
                  <li>• Pomegranate Blue Burst</li>
                  <li>• Orange Breeze</li>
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
              className="inline-block px-6 sm:px-10 py-3 sm:py-4 text-white font-bold text-base sm:text-lg rounded-full transition-all duration-500 bg-purple-600 hover:bg-purple-500 hover:scale-110 hover:shadow-[0_0_20px_rgba(147,51,234,0.5)]"
            >
              Return to Flavors
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
