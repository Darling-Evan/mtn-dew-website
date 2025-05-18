"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import StaticMountainBackground from "@/components/StaticMountainBackground";

const PromotionsPage = () => {
  // This data could be moved to a separate file or fetched from an API
  const currentPromotions = [
    {
      id: 1,
      title: "Did You Catch Kiss From A Lime on Game Day?",
      description: "",
      image: "./mtn-dew-2025-superbowl-hero-news-hero.png",
      validUntil: "",
      externalUrl:
        "https://www.mountaindew.com/news/did-you-catch-kiss-lime-game-day",
    },
    {
      id: 2,
      title: "<strong>New Flavor Alert</strong>",
      description: "Try the newest flavor: Mountain Dew Cabo Citrus",
      image: "./cabo_citrus.png",
      validUntil: "Summer 2025",
      externalUrl: "https://www.google.com/search?q=mountain+dew+cabo+citrus",
    },
    {
      id: 3,
      title: "Return of Summer Freeze Flavor",
      description: "Blast of Summer is back!",
      image: "./summer_freeze.png",
      validUntil: "Summer 2025",
      externalUrl: "https://www.google.com/search?q=summer+freeze",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-lime-700">
      <StaticMountainBackground />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
              <span className="text-lime-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]">
                Current Promotions
              </span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
              Stay updated with the latest Mountain Dew promotions, new flavors,
              and exclusive offers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8">
            {currentPromotions.map((promo, index) => (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-black/50 backdrop-blur-sm rounded-xl overflow-hidden border border-lime-400/20 hover:border-lime-400/40 transition-colors duration-300"
              >
                <div className="relative h-40 sm:h-48 w-full">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3
                    className="text-lg sm:text-xl font-bold text-lime-400 mb-2"
                    dangerouslySetInnerHTML={{ __html: promo.title }}
                  />
                  <p className="text-sm sm:text-base text-gray-300 mb-4">
                    {promo.description}
                  </p>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                    {promo.validUntil && (
                      <span className="text-xs sm:text-sm text-gray-400">
                        Valid through: {promo.validUntil}
                      </span>
                    )}
                    <motion.a
                      href={promo.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`bg-lime-400 text-black px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-lime-300 transition-colors duration-300 cursor-pointer ${
                        !promo.validUntil ? "w-full sm:w-auto" : ""
                      }`}
                    >
                      Learn More
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 sm:mt-16 text-center"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
              <strong>(COMING SOON)</strong> Want to stay updated?
            </h2>
            <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6">
              Subscribe to our newsletter for exclusive offers and new flavor
              announcements.
            </p>
            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 sm:gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-full bg-black/50 border border-lime-400/20 text-white placeholder-gray-400 focus:outline-none focus:border-lime-400 text-sm sm:text-base"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-lime-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-lime-300 transition-colors duration-300 text-sm sm:text-base"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PromotionsPage;
