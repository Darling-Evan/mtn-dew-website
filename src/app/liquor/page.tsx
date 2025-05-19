"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import Link from "next/link";
import AgeVerification from "@/components/AgeVerification";

const liquors = [
  {
    name: "Mountain Dew Original",
    description:
      "The classic Mountain Dew flavor in a premium liquor form. Experience the electrifying taste that's been quenching thirsts since 1940, now with a kick.",
    image: "./mountain-dew-bottle.png",
    color: "from-lime-400 to-lime-600",
    textColor: "text-lime-400",
    didYouKnow:
      "Mountain Dew was originally created as a mixer for moonshine in the 1940s. The name 'Mountain Dew' was actually a slang term for moonshine! This full-circle moment brings the brand back to its roots with a premium liquor offering.",
  },
];

export default function LiquorPage() {
  const [flippedStates, setFlippedStates] = useState<Record<string, boolean>>(
    {}
  );
  const [isVerified, setIsVerified] = useState(false);

  const toggleFlip = useMemo(
    () => (liquorName: string) => {
      setFlippedStates((prev) => ({
        ...prev,
        [liquorName]: !prev[liquorName],
      }));
    },
    []
  );

  if (!isVerified) {
    return <AgeVerification onVerified={() => setIsVerified(true)} />;
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="relative pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
            <span className="text-lime-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]">
              Mountain Dew Liquors
            </span>
          </h1>

          <div className="space-y-8">
            {liquors.map((liquor, index) => (
              <motion.div
                key={liquor.name}
                initial={
                  index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.3,
                  delay: index === 0 ? 0 : index * 0.05,
                }}
                className="bg-black/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border border-lime-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
                  {/* Image Section */}
                  <div
                    className="relative h-[300px] sm:h-[400px] w-full cursor-pointer perspective-1000"
                    onClick={() => toggleFlip(liquor.name)}
                  >
                    <motion.div
                      animate={{
                        rotateY: flippedStates[liquor.name] ? 180 : 0,
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="relative w-full h-full preserve-3d"
                    >
                      {/* Front of card */}
                      <motion.div
                        className="absolute w-full h-full backface-hidden"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <Image
                          src={liquor.image}
                          alt={liquor.name}
                          fill
                          className="object-contain"
                          priority={index < 2}
                          loading={index < 2 ? "eager" : "lazy"}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          quality={75}
                        />
                      </motion.div>

                      {/* Back of card */}
                      <motion.div
                        className="absolute w-full h-full backface-hidden bg-black/40 p-6 sm:p-8 rounded-xl"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <h3 className="text-xl sm:text-2xl font-bold text-lime-400 mb-4">
                          Did You Know?
                        </h3>
                        <p className="text-white text-base sm:text-lg">
                          {liquor.didYouKnow}
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div>
                    <h2
                      className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${liquor.textColor}`}
                    >
                      {liquor.name}
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg">
                      {liquor.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom spacing and hint */}
          <div className="mt-12">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lime-400/70 text-center"
            >
              mountain dew liquors - more flavors to come!
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
