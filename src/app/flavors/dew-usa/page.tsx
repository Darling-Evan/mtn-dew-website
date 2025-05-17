"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// const rotatingAnimation = {
//   initial: { rotate: 0 },
//   animate: {
//     rotate: 360,
//     transition: {
//       duration: 20,
//       repeat: Infinity,
//       ease: "linear",
//     },
//   },
// };

export default function DewUSAPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-white to-blue-900 relative overflow-hidden">
      {/* Secret webpage indicator */}
      <div className="absolute top-4 right-4 z-20 text-green-400 text-sm font-mono">
        secret webpage (3/5)
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* American Flag Stars */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: "20px",
              height: "20px",
              background: "white",
              clipPath:
                "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              boxShadow: "0 0 10px 2px rgba(255, 255, 255, 0.5)",
            }}
            animate={{
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1],
              x: [0, Math.random() * 20 - 10],
              y: [0, Math.random() * 20 - 10],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 5 + 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          />
        ))}
        {/* Smaller stars for depth */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`small-star-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: "10px",
              height: "10px",
              background: "white",
              clipPath:
                "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              boxShadow: "0 0 5px 1px rgba(255, 255, 255, 0.3)",
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.1, 1],
              x: [0, Math.random() * 15 - 7.5],
              y: [0, Math.random() * 15 - 7.5],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl w-full bg-black/50 backdrop-blur-lg rounded-2xl p-12 border border-red-500/30"
        >
          <div className="text-center mb-16">
            <motion.h1
              className="text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-white to-blue-600 drop-shadow-[0_0_15px_rgba(248,113,113,0.8)] drop-shadow-[0_0_30px_rgba(248,113,113,0.6)]"
              variants={floatingAnimation}
              initial="initial"
              animate="animate"
            >
              Dew{" "}
              <span
                className="inline-block w-8 h-8 mx-2 align-middle"
                style={{
                  background: "white",
                  clipPath:
                    "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                }}
              ></span>{" "}
              USA
            </motion.h1>
            <p className="text-2xl text-fuchsia-700 font-semibold">
              The Patriotic Blend of Voltage, Code Red, and White Out
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative h-[600px]">
              <Image
                src="/images/flavors/dewusa.png"
                alt="Dew USA"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-red-900/40 p-8 rounded-xl backdrop-blur-sm"
              >
                <h2 className="text-3xl font-bold text-red-400 mb-6">
                  The American Classic
                </h2>
                <p className="text-white-400 text-lg leading-relaxed">
                  Dew USA is a special blend that combines the best of three
                  iconic flavors: Voltage, Code Red, and White Out. This
                  patriotic combination creates a unique taste that celebrates
                  the spirit of the USA.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-sky-900/40 p-8 rounded-xl backdrop-blur-sm"
              >
                <h2 className="text-3xl font-bold text-sky-400 mb-6">
                  A Limited Time Treasure
                </h2>
                <p className="text-white-400 text-lg leading-relaxed">
                  Released in 2021 for a limited time, Dew USA quickly became a
                  fan favorite. It was one of the most memorable and best
                  limited edition flavors to ever release, and we can only hope
                  that it makes its return in the near future. If you know, you
                  know.
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 text-center"
          >
            <Link
              href="/flavors"
              className="inline-block px-10 py-4 text-fuchsia-700 font-bold text-lg rounded-full transition-all duration-500 bg-gradient-to-r from-red-500 via-white to-blue-500 hover:scale-110 hover:shadow-[0_0_20px_rgba(248,113,113,0.5)]"
            >
              Return to Flavors
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
