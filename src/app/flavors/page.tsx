"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const flavors = [
  {
    name: "Original Flavor",
    description:
      "The classic citrus-flavored carbonated soft drink that started it all. Experience the electrifying taste that's been quenching thirsts since 1940.",
    image: "/mountain-dew-bottle.png",
    color: "from-green-400 to-green-600",
    textColor: "text-green-400",
  },
  // We can add more flavors here later
];

export default function FlavorsPage() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
          <span className="text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]">
            The flavors of Mountain Dew
          </span>
        </h1>

        <div className="grid grid-cols-1 gap-12">
          {flavors.map((flavor, index) => (
            <motion.div
              key={flavor.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                {/* Image Section */}
                <div
                  className="relative h-[400px] w-full cursor-pointer perspective-1000"
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="relative w-full h-full preserve-3d"
                  >
                    {/* Front of card */}
                    <motion.div
                      className="absolute w-full h-full backface-hidden"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <Image
                        src={flavor.image}
                        alt={flavor.name}
                        fill
                        className="object-contain"
                      />
                    </motion.div>

                    {/* Back of card */}
                    <motion.div
                      className="absolute w-full h-full backface-hidden bg-gradient-to-b from-green-900 to-cyan-900 rounded-xl p-6 flex items-center justify-center"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      <div className="text-center text-white">
                        <h3 className="text-2xl font-bold mb-4 text-green-400">
                          Did You Know?
                        </h3>
                        <p className="text-lg">
                          Mountain Dew was first created in 1940 by Barney and
                          Ally Hartman in Tennessee. The name "Mountain Dew" was
                          originally a slang term for moonshine! It was actually
                          intended to be a mixer for moonshine as well, but it
                          was so good that it became a popular drink on its own.
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col justify-center">
                  <h2 className={`text-3xl font-bold mb-4 ${flavor.textColor}`}>
                    {flavor.name}
                  </h2>
                  <p className="text-gray-300 text-lg">{flavor.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
