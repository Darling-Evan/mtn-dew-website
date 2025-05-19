"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface AgeVerificationProps {
  onVerified: () => void;
}

export default function AgeVerification({ onVerified }: AgeVerificationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if we're in the browser environment
    if (typeof window !== "undefined") {
      const storedData = localStorage.getItem("ageVerification");
      if (storedData) {
        const { visitsLeft, timestamp } = JSON.parse(storedData);
        // Check if the stored data is still valid (less than 24 hours old)
        const isRecent = Date.now() - timestamp < 24 * 60 * 60 * 1000;

        if (isRecent && visitsLeft > 0) {
          // Update visits left and hide verification
          localStorage.setItem(
            "ageVerification",
            JSON.stringify({
              visitsLeft: visitsLeft - 1,
              timestamp: Date.now(),
            })
          );
          setIsVisible(false);
          onVerified();
        } else {
          // Reset if data is old or no visits left
          localStorage.removeItem("ageVerification");
        }
      }
    }
  }, [onVerified]);

  const handleVerify = () => {
    // Store verification with 3 visits remaining
    localStorage.setItem(
      "ageVerification",
      JSON.stringify({
        visitsLeft: 3,
        timestamp: Date.now(),
      })
    );
    setIsVisible(false);
    onVerified();
  };

  const handleDecline = () => {
    router.push("/flavors");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-black border-2 border-lime-400/20 rounded-2xl p-8 max-w-md w-full mx-4"
          >
            <h2 className="text-2xl font-bold text-lime-400 mb-4 text-center">
              Age Verification Required
            </h2>
            <p className="text-gray-300 mb-6 text-center">
              You must be 21 years or older to view this content. By entering,
              you confirm that you are of legal drinking age.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleVerify}
                className="bg-lime-400 text-black font-bold py-2 px-6 rounded-full hover:bg-lime-400/90 transition-colors"
              >
                I am 21 or older
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDecline}
                className="bg-transparent border-2 border-lime-400 text-lime-400 font-bold py-2 px-6 rounded-full hover:bg-lime-400/10 transition-colors"
              >
                I am under 21
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
