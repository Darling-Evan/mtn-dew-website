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
//   rotate: [0, 360],
//   transition: {
//     duration: 20,
//     repeat: Infinity,
//     ease: "linear",
//   },
// };

export default function BajaBlastPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-900 to-fuchsia-900 relative overflow-hidden">
      {/* Secret webpage indicator */}
      <div className="absolute top-4 right-4 z-20 text-green-400 text-sm font-mono">
        secret webpage (2/5)
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Baja Blast bottles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`bottle-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.8, 1, 1, 0.8],
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              rotate: i % 2 === 0 ? [0, 360] : [360, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2 + Math.random() * 5,
            }}
          >
            <div className="relative w-20 h-40">
              <Image
                src="../FullSize_Baja.png"
                alt="Floating Baja Blast Bottle"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        ))}

        {/* Animated bubbles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`bubble-${i}`}
            className="absolute w-2 h-2 bg-teal-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: "0 0 10px 2px rgba(45, 212, 191, 0.3)",
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
              y: [0, -100],
              x: [0, Math.random() * 20 - 10],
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
          className="max-w-6xl w-full bg-black/50 backdrop-blur-lg rounded-2xl p-6 sm:p-12 border border-teal-500/30"
        >
          <div className="text-center mb-8 sm:mb-16">
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-teal-400 drop-shadow-[0_0_15px_rgba(45,212,191,0.8)] drop-shadow-[0_0_30px_rgba(45,212,191,0.6)]"
              variants={floatingAnimation}
              initial="initial"
              animate="animate"
            >
              Baja Blast
            </motion.h1>
            <p className="text-xl sm:text-2xl text-teal-400/70">
              The Taco Bell Legend
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            <div className="relative h-[400px] sm:h-[500px] md:h-[600px]">
              <Image
                src="../bajablast.png"
                alt="Baja Blast"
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
                className="bg-teal-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-teal-400 mb-4 sm:mb-6">
                  The Taco Bell Exclusive
                </h2>
                <p className="text-white-400 text-base sm:text-lg leading-relaxed">
                  Baja Blast was first introduced in 2004 as an exclusive flavor
                  at Taco Bell restaurants. This tropical citrus-flavored soda
                  quickly became a fan favorite, known for its unique blend of
                  lime, orange, and tangerine flavors that perfectly
                  complemented Taco Bell&apos;s menu.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-teal-900/40 p-6 sm:p-8 rounded-xl backdrop-blur-sm"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-teal-400 mb-4 sm:mb-6">
                  Fan Favorite
                </h2>
                <p className="text-white-400 text-base sm:text-lg leading-relaxed">
                  The partnership between Mountain Dew and Taco Bell was a match
                  made in heaven. The refreshing taste of Baja Blast became
                  synonymous with Taco Bell&apos;s brand, and it&apos;s now
                  considered one of the most successful exclusive flavor
                  partnerships in fast food history.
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
              onClick={(e) => {
                e.preventDefault();
                window.location.href = "/mtn-dew-website/flavors";
              }}
              className="inline-block px-6 sm:px-10 py-3 sm:py-4 text-white font-bold text-base sm:text-lg rounded-full transition-all duration-500 bg-blue-600 hover:bg-blue-500 hover:scale-110 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
            >
              Return to Flavors
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
