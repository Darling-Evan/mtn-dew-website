"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

type AgeVerificationProps = {
  onConfirm: () => void;
  onDecline: () => void;
};

export default function AgeVerification({
  onConfirm,
  onDecline,
}: AgeVerificationProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-black border-2 border-lime-400/20 rounded-2xl p-8 max-w-md w-full mx-4 outline-none"
        role="dialog"
        aria-labelledby="age-gate-title"
        aria-modal="true"
      >
        <h2
          id="age-gate-title"
          className="text-2xl font-bold text-lime-400 mb-4 text-center"
        >
          Age Verification Required
        </h2>
        <p className="text-gray-300 mb-6 text-center">
          You must be 21 years or older to view this content. By entering, you
          confirm that you are of legal drinking age.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onConfirm}
            className="bg-lime-400 text-black font-bold py-2 px-6 rounded-full hover:bg-lime-400/90 transition-colors"
          >
            I am 21 or older
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDecline}
            className="bg-transparent border-2 border-lime-400 text-lime-400 font-bold py-2 px-6 rounded-full hover:bg-lime-400/10 transition-colors"
          >
            I am under 21
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
