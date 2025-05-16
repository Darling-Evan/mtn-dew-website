"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-black via-black to-teal-900 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-500/10 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left max-w-xl mx-auto lg:mx-0"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              <span className="text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]">
                Mountain Dew
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Experience the electrifying taste of Mountain Dew. A
              citrus-flavored carbonated soft drink that&apos;s been quenching
              thirsts and fueling adventures since 1940. Also, I hid secrets
              around the website, try to find them!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/flavors" prefetch>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-400 text-black font-bold py-3 px-8 rounded-full 
                           hover:bg-green-300 transition-colors duration-300 
                           shadow-lg shadow-green-400/20"
                >
                  Experience the Flavors
                </motion.button>
              </Link>
              <Link href="/promotions">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border-2 border-green-400 text-green-400 font-bold py-3 px-8 rounded-full 
                           hover:bg-green-400/10 transition-colors duration-300 
                           shadow-lg shadow-green-400/20"
                >
                  Latest Promotions
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative h-[1000px] w-full flex items-center justify-center"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <Link href="/flavors" className="cursor-pointer">
                <motion.div
                  className="relative w-64 h-[700px]"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src="/mountain-dew-bottle.png"
                    alt="Mountain Dew Original Bottle"
                    fill
                    className="object-contain drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                    priority
                  />
                  <div className="absolute -inset-8 bg-green-400/0 hover:bg-green-400/10 transition-colors duration-300 rounded-full" />
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
