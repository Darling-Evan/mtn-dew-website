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
      image: "/mtn-dew-2025-superbowl-hero-news-hero.png",
      validUntil: "",
      externalUrl:
        "https://www.mountaindew.com/news/did-you-catch-kiss-lime-game-day",
    },
    {
      id: 2,
      title: "<strong>New Flavor Alert</strong>",
      description: "Try the newest flavor: Mountain Dew Cabo Citrus",
      image: "/cabo_citrus.png",
      validUntil: "Summer 2025",
      externalUrl: "https://www.google.com/search?q=mountain+dew+cabo+citrus",
    },
    {
      id: 3,
      title: "Return of Summer Freeze Flavor",
      description: "Blast of Summer is back!",
      image: "/summer_freeze.png",
      validUntil: "Summer 2025",
      externalUrl: "https://www.google.com/search?q=summer+freeze",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-teal-900">
      <StaticMountainBackground />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              <span className="text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]">
                Current Promotions
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Stay updated with the latest Mountain Dew promotions, new flavors,
              and exclusive offers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentPromotions.map((promo, index) => (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-black/50 backdrop-blur-sm rounded-xl overflow-hidden border border-green-400/20 hover:border-green-400/40 transition-colors duration-300"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-xl font-bold text-green-400 mb-2"
                    dangerouslySetInnerHTML={{ __html: promo.title }}
                  />
                  <p className="text-gray-300 mb-4">{promo.description}</p>
                  <div className="flex justify-between items-center">
                    {promo.validUntil && (
                      <span className="text-sm text-gray-400">
                        Valid through: {promo.validUntil}
                      </span>
                    )}
                    <motion.a
                      href={promo.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`bg-green-400 text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-300 transition-colors duration-300 cursor-pointer ${
                        !promo.validUntil ? "ml-auto" : ""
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
            className="mt-16 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              <strong>(COMING SOON)</strong> Want to stay updated?
            </h2>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for exclusive offers and new flavor
              announcements.
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-full bg-black/50 border border-green-400/20 text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-green-300 transition-colors duration-300"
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
