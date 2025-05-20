"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useMemo } from "react";
import Link from "next/link";
import AgeVerification from "@/components/AgeVerification";

const liquors = [
  {
    name: "Hard Original",
    description: "The original. The iconic. Now Hard with 5% ABV.",
    image: "./hardoriginal.png",
    textColor: "text-lime-400",
    didYouKnow:
      "Available in 12oz and 24oz cans. Single Serve can, Original 12 Pack, Variety 12 Pack.",
  },
  {
    name: "Hard Baja Blast",
    description: "Fan Favorite. Cult Following. Now Hard w/ 5% ABV.",
    image: "./hardbajablast.png",
    textColor: "text-sky-400",
    didYouKnow:
      "Available in 12oz and 24oz cans. Single Serve can, Baja Blast 12 Pack, Variety 12 Pack.",
  },
  {
    name: "Hard Livewire",
    description:
      "That ridiculously refreshing orange taste. Now Hard with 5% ABV.",
    image: "./livewire.png",
    textColor: "text-orange-400",
    didYouKnow: "Available in 24oz cans. Single Serve can.",
  },
  {
    name: "Hard Black Cherry",
    description: "Unavailable. Was very good tho.",
    image: "./tallblackcherry.png",
    textColor: "text-red-400",
    didYouKnow: "Now unavailable, was replaced by Code Red.",
  },
  {
    name: "Hard Code Red",
    description: "Punch of cherry flavor. Now Hard w/ 5% ABV.",
    image: "./hardcodered.png",
    textColor: "text-red-400",
    didYouKnow:
      "Available in 12oz and24oz cans. Single Serve can, Variety 12 Pack.",
  },
  {
    name: "Mtn Dew",
    description: "The original. Now Hard with 5% ABV.",
    image: "./hardmtndew.png",
    textColor: "text-lime-400",
    didYouKnow:
      "Available in 12oz and 24oz cans. Single Serve can, Variety 12 Pack, Original 12 Pack.",
  },
  {
    name: "Baja Blast",
    description: "The fan favorite. Now Hard w/ 5% ABV.",
    image: "./hardbajablastsmall.png",
    textColor: "text-sky-400",
    didYouKnow:
      "Available in 12oz and 24oz cans. Single Serve can, Variety 12 Pack, Baja Blast 12 Pack, Baja Blast Mix 12 Pack.",
  },
  {
    name: "Black Cherry",
    description: "Unavailable. Was very good tho.",
    image: "./hardblackcherry.png",
    textColor: "text-red-400",
    didYouKnow: "Now unavailable, was replaced by Code Red.",
  },
  {
    name: "Livewire",
    description: "The orange flavor. Now Hard w/ 5% ABV.",
    image: "./hardlivewire.png",
    textColor: "text-orange-400",
    didYouKnow:
      "Available in 12oz and 24oz cans. Single Serve can, Variety 12 Pack.",
  },
  {
    name: "Watermelon",
    description:
      "Big taste. Pretty in pink. Now Hard w/ 5% ABV. Sadly no longer available.",
    image: "./watermelonhard.png",
    textColor: "text-pink-400",
    didYouKnow: "No longer available.",
  },
  {
    name: "Code Red",
    description: "Punch of cherry flavor. Now Hard w/ 5% ABV.",
    image: "./hardcoderedsmall.png",
    textColor: "text-red-400",
    didYouKnow:
      "Available in 12oz and 24oz cans. Single Serve can, Variety 12 Pack.",
  },
  {
    name: "12 Pack Regular",
    description: "The original. Now Hard with 5% ABV.",
    image: "./hardmtndew12pack.png",
    textColor: "text-lime-400",
    didYouKnow: "Available now.",
  },
  {
    name: "12 Pack Baja Blast",
    description: "The fan favorite. Now Hard w/ 5% ABV.",
    image: "./hardbajablast12pack2.png",
    textColor: "text-sky-400",
    didYouKnow: "Available now.",
  },
  {
    name: "Mix Pack with Watermelon",
    description: "Mtn Dew, Livewire, Baja Blast, Watermelon",
    image: "./hardpackwithmelon.png",
    textColor: "text-pink-400",
    didYouKnow:
      "Sadly no longer available. The pack is, just without Watermelon.",
  },
  {
    name: "Mix Pack with Black Cherry",
    description: "Mtn Dew, Livewire, Baja Blast, Black Cherry",
    image: "./originalmixpack.png",
    textColor: "text-red-400",
    didYouKnow:
      "Sadly no longer available. The pack is, just without Black Cherry.",
  },
  {
    name: "Mix Pack with Code Red",
    description: "4 refreshing flavors. 1 perfect pack.",
    image: "./hardpackwithcodered.png",
    textColor: "text-red-400",
    didYouKnow: "Variety Pack of 12 12oz Cans, 3 Cans Per Style",
  },
  {
    name: "Baja Blast Mix Pack",
    description:
      "This fan-favorite now comes in 4 ridiculously refreshing flavors. Now available year-round!",
    image: "./bajablastmixpack.png",
    textColor: "text-sky-400",
    didYouKnow: "Variety Pack of 12 12oz Cans, 3 Cans Per Style",
  },
  {
    name: "Baja Blast Mango",
    description: "Mango. Now Hard w/ 5% ABV.",
    image: "./hardbajamango.png",
    textColor: "text-orange-400",
    didYouKnow: "Available in 12oz. Baja Blast Mix 12 Pack.",
  },
  {
    name: "Baja Blast Pineapple",
    description: "Pineapple. Now Hard w/ 5% ABV.",
    image: "./hardbajapineapple.png",
    textColor: "text-yellow-400",
    didYouKnow: "Available in 12oz cans. Baja Blast Mix 12 Pack.",
  },
  {
    name: "Baja Blast Punch",
    description: "Fruit Punch. Now Hard w/ 5% ABV.",
    image: "./hardbajapunch.png",
    textColor: "text-red-400",
    didYouKnow: "Available in 12oz cans. Baja Blast Mix 12 Pack.",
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
          <div className="flex justify-center mb-8">
            <a
              href="https://www.hardmountaindew.com/locate"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:opacity-50 transition-opacity"
            >
              <div className="relative w-96 h-48">
                <Image
                  src="./harddewlogo.png"
                  alt="Hard Dew Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </a>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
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
                {liquor.name === "Baja Blast Mix Pack" ? (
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
                            Fun Facts
                          </h3>
                          <p className="text-white text-base sm:text-lg">
                            {liquor.didYouKnow}
                          </p>
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Content Section */}
                    <div>
                      <Link href="/liquor/baja-blast-mix">
                        <h2
                          className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${liquor.textColor} text-center hover:opacity-60 transition-opacity cursor-pointer`}
                        >
                          {liquor.name}
                        </h2>
                      </Link>
                      <div className="flex justify-center mb-6">
                        <div className="relative w-30 h-30">
                          <Image
                            src="./abv.png"
                            alt="5% ABV"
                            fill
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>
                      <p className="text-gray-300 text-base sm:text-lg text-center">
                        {liquor.description}
                      </p>
                    </div>
                  </div>
                ) : (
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
                            Fun Facts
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
                        className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${liquor.textColor} text-center`}
                      >
                        {liquor.name}
                      </h2>
                      <div className="flex justify-center mb-6">
                        <div className="relative w-30 h-30">
                          <Image
                            src="./abv.png"
                            alt="5% ABV"
                            fill
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>
                      <p className="text-gray-300 text-base sm:text-lg text-center">
                        {liquor.description}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom spacing and hint */}
          <div className="mt-32">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lime-400/70 text-center"
            ></motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
