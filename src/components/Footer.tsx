"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-black/80 backdrop-blur-sm border-t border-green-400/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-green-400 font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-green-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/flavors"
                  className="text-gray-300 hover:text-green-400 transition-colors"
                >
                  Flavors
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-green-400 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-green-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-green-400 font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Email: snaggysum1@gmail.com</li>
              <li>Location: Minnesota, USA</li>
            </ul>
          </div>

          {/* Copyright */}
          <div>
            <h3 className="text-green-400 font-bold mb-4">About</h3>
            <p className="text-gray-300">
              A fan-made website showcasing Mountain Dew flavors, created with
              Next.js and AI assistance.
            </p>
            <p className="text-gray-400 text-sm mt-4">
              © {new Date().getFullYear()} Mountain Dew Fan Site. Not affiliated
              with PepsiCo.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
