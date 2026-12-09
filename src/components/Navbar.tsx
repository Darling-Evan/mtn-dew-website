"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import SiteImage from "@/components/SiteImage";
import { HIDE_CHROME_PATHS, TRANSPARENT_NAV_PATHS } from "@/lib/site";

const navItems = [
  { name: "Home", href: "/" },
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

const linkClass =
  "text-gray-300 hover:text-[#56BC47] px-3 py-2 rounded-md text-base font-medium transition-colors";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFlavorsOpen, setIsFlavorsOpen] = useState(false);
  const pathname = usePathname();
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsOpen(false);
    setIsFlavorsOpen(false);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsFlavorsOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setIsFlavorsOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  if (HIDE_CHROME_PATHS.has(pathname)) {
    return null;
  }

  const transparent = TRANSPARENT_NAV_PATHS.has(pathname);

  return (
    <nav
      ref={navRef}
      className={`absolute w-full z-50 transition-colors duration-300 ${
        transparent ? "bg-transparent" : "bg-black/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="block" aria-label="Mountain Dew home">
              <div className="relative w-20 h-20">
                <SiteImage
                  src="/favicon.ico"
                  alt=""
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navItems.slice(0, 1).map((item) => (
                <Link key={item.name} href={item.href} className={linkClass}>
                  {item.name}
                </Link>
              ))}

              <div className="relative">
                <button
                  onClick={() => setIsFlavorsOpen((open) => !open)}
                  className={`${linkClass} flex items-center`}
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

              {navItems.slice(1).map((item) => (
                <Link key={item.name} href={item.href} className={linkClass}>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-[#56BC47] hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#56BC47]"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-sm"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="text-gray-300 hover:text-[#56BC47] block px-3 py-2 rounded-md text-lg font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>

              <div>
                <button
                  onClick={() => setIsFlavorsOpen((open) => !open)}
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

              {navItems.slice(1).map((item) => (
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
