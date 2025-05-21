"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function BajaBlastMixPage() {
  return (
    <div className="min-h-screen bg-[#004E66]">
      <div className="absolute top-4 right-4 text-lime-400 text-sm font-bold">
        secret page (4/5)
      </div>
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <motion.h1
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-4xl sm:text-5xl font-bold mb-6"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-orange-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.8)] drop-shadow-[0_0_30px_rgba(251,191,36,0.6)]">
                Baja Blast Mix Pack
              </span>
            </motion.h1>
            <p className="text-white text-lg sm:text-xl max-w-3xl mx-auto">
              A tropical explosion of flavors that will take your taste buds on
              a journey through paradise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative h-[500px] w-full"
            >
              <Image
                src="../fun.png"
                alt="Baja Blast Mix Pack"
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Content Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-6 bg-black/20 backdrop-blur-sm p-8 rounded-2xl border-2 border-yellow-400/30 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
            >
              <div>
                <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-orange-400 text-2xl sm:text-3xl font-bold mb-4">
                  The Ultimate Tropical Experience
                </h2>
                <p className="text-white text-base sm:text-lg">
                  The Baja Blast Mix Pack brings together four incredible
                  flavors that will transport you to a tropical paradise. Each
                  can is a unique adventure waiting to be discovered.
                </p>
              </div>

              <div>
                <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-orange-400 text-xl sm:text-2xl font-bold mb-3">
                  What&apos;s Inside?
                </h3>
                <ul className="text-white space-y-2">
                  <li>• Classic Baja Blast - The original tropical lime</li>
                  <li>• Baja Blast Mango - Sweet and tangy mango twist</li>
                  <li>• Baja Blast Pineapple - Tropical pineapple paradise</li>
                  <li>• Baja Blast Punch - Fruity punch explosion</li>
                </ul>
              </div>

              <div>
                <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-orange-400 text-xl sm:text-2xl font-bold mb-3">
                  Perfect For
                </h3>
                <p className="text-white text-base sm:text-lg">
                  Beach days, pool parties, summer barbecues, or any time you
                  want to bring the tropical vibes. Each flavor is crafted to
                  deliver that perfect balance of refreshment and flavor.
                </p>
              </div>

              <Link
                href="/liquor"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = "/mtn-dew-website/liquor";
                }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-yellow-400 via-red-500 to-orange-400 text-black font-bold py-3 px-8 rounded-full hover:from-yellow-500 hover:via-red-600 hover:to-orange-500 transition-all shadow-lg shadow-red-500/20"
                >
                  Back to Liquors
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
