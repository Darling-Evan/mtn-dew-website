"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFlavorsOpen, setIsFlavorsOpen] = useState(false);
  const pathname = usePathname();
  const isFlavorsPage = pathname === "/flavors";
  const isPitchBlackPage = pathname === "/flavors/pitch-black";
  const isBajaBlastPage = pathname === "/flavors/baja-blast";
  const isDewUSAPage = pathname === "/flavors/dew-usa";
  const isBajaBlastMixPage = pathname === "/liquor/baja-blast-mix";
  const isAMPPage = pathname === "/amp";
  const isRiseEnergyPage = pathname === "/rise-energy";
  const isKickstartPage = pathname === "/kickstart";
  const isGameFuelPage = pathname === "/game-fuel";

  // Don't render the navbar on these pages
  if (
    isPitchBlackPage ||
    isBajaBlastPage ||
    isDewUSAPage ||
    isBajaBlastMixPage
  ) {
    return null;
  }

  const navItems = [
    { name: "Promotions", href: "/promotions" },
    { name: "Calendar", href: "/calendar" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const flavorsItems = [
    { name: "Regular Flavors", href: "/flavors" },
    { name: "AMP", href: "/amp" },
    { name: "Game Fuel", href: "/game-fuel" },
    { name: "Kickstart", href: "/kickstart" },
    { name: "Rise Energy", href: "/rise-energy" },
    { name: "Liquor", href: "/liquor" },
  ];

  return (
    <nav
      className={`absolute w-full z-50 transition-colors duration-300 ${
        isFlavorsPage ||
        isAMPPage ||
        isRiseEnergyPage ||
        isKickstartPage ||
        isGameFuelPage
          ? "bg-transparent"
          : "bg-black/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <div className="relative w-20 h-20">
                <Image
                  src="./favicon.ico"
                  alt="Mountain Dew"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {/* Home Link */}
              <Link
                href="/"
                className="text-gray-300 hover:text-[#56BC47] px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                Home
              </Link>

              {/* Flavors Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsFlavorsOpen(!isFlavorsOpen)}
                  className="text-gray-300 hover:text-[#56BC47] px-3 py-2 rounded-md text-base font-medium transition-colors flex items-center"
                  aria-expanded={isFlavorsOpen}
                  aria-controls="desktop-flavors-menu"
                  aria-haspopup="true"
                >
                  Flavors
                  <svg
                    className={`ml-2 h-4 w-4 transition-transform ${
                      isFlavorsOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <AnimatePresence>
                  {isFlavorsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-black/95 backdrop-blur-md ring-1 ring-[#56BC47]/30 shadow-[#56BC47]/10"
                      id="desktop-flavors-menu"
                      role="menu"
                    >
                      <div className="py-1">
                        {flavorsItems.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="block px-4 py-2 text-sm text-gray-300 hover:text-[#56BC47] hover:bg-[#56BC47]/10 transition-colors"
                            onClick={() => setIsFlavorsOpen(false)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Other Nav Items */}
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-[#56BC47] px-3 py-2 rounded-md text-base font-medium transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-[#56BC47] hover:bg-gray-700 focus:outline-none"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-sm"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Flavors Dropdown in Mobile */}
              <div>
                <button
                  onClick={() => setIsFlavorsOpen(!isFlavorsOpen)}
                  className="w-full text-left text-gray-300 hover:text-[#56BC47] px-3 py-2 rounded-md text-lg font-medium transition-colors flex items-center justify-between"
                  aria-expanded={isFlavorsOpen}
                  aria-controls="mobile-flavors-menu"
                  aria-haspopup="true"
                >
                  Flavors
                  <svg
                    className={`h-5 w-5 transition-transform ${
                      isFlavorsOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <AnimatePresence>
                  {isFlavorsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4"
                      id="mobile-flavors-menu"
                      role="menu"
                    >
                      {flavorsItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block px-3 py-2 text-gray-300 hover:text-[#56BC47] text-base font-medium transition-colors"
                          onClick={() => {
                            setIsFlavorsOpen(false);
                            setIsOpen(false);
                          }}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Other Nav Items in Mobile */}
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-[#56BC47] block px-3 py-2 rounded-md text-lg font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
