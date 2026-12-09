"use client";

import { motion } from "framer-motion";
import SiteImage from "@/components/SiteImage";
import MountainBackground from "@/components/MountainBackground";
import { currentPromotions } from "@/data/promotions";

const PromotionsPage = () => {
  return (
    <div className="min-h-screen bg-[#56BC47]">
      <MountainBackground parallax={false} />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
              <span className="text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.3)]">
                Current Promotions
              </span>
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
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
                className="bg-black/90 backdrop-blur-sm rounded-xl overflow-hidden border border-[#56BC47]/30 hover:border-[#56BC47]/50 transition-colors duration-300"
              >
                <div className="relative h-40 sm:h-48 w-full">
                  <SiteImage
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[#56BC47] mb-2 drop-shadow-[0_0_8px_rgba(86,188,71,0.3)]">
                    {promo.title}
                  </h3>
                  {promo.description.trim() && (
                    <p className="text-sm sm:text-base text-[#56BC47]/90 mb-4">
                      {promo.description}
                    </p>
                  )}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
                    {promo.validUntil && (
                      <span className="text-xs sm:text-sm text-[#56BC47]/70">
                        Valid through: {promo.validUntil}
                      </span>
                    )}
                    <motion.a
                      href={promo.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#FF6B00] text-white px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold hover:bg-[#FF6B00]/90 transition-all duration-300 cursor-pointer shadow-lg shadow-[#FF6B00]/20"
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
              Newsletter coming soon
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-md mx-auto">
              Flavor drop emails aren&apos;t wired up yet. Check the calendar
              page or the official Mountain Dew site in the meantime.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PromotionsPage;
