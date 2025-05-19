"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const isPitchBlackPage = pathname === "/flavors/pitch-black";
  const isBajaBlastPage = pathname === "/flavors/baja-blast";
  const isDewUSAPage = pathname === "/flavors/dew-usa";
  const isBajaBlastMixPage = pathname === "/liquor/baja-blast-mix";

  // Don't render the footer on the Pitch Black page
  if (
    isPitchBlackPage ||
    isBajaBlastPage ||
    isDewUSAPage ||
    isBajaBlastMixPage
  ) {
    return null;
  }

  return (
    <footer className="bg-black/80 backdrop-blur-sm border-t border-[#56BC47]/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">Quick Links</h3>
            <div className="space-y-4">
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/flavors"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    Flavors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/liquor"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    Liquor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/promotions"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    Promotions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/calendar"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    Calendar
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-base text-gray-300 hover:text-[#56BC47]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">Resources</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://www.mountaindew.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-[#56BC47]"
                >
                  Official Mountain Dew
                </a>
              </li>
              <li>
                <a
                  href="https://mountaindew.fandom.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-[#56BC47]"
                >
                  Mountain Dew Wiki
                </a>
              </li>
              <li>
                <a
                  href="https://www.reddit.com/r/mountaindew/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-[#56BC47] flex items-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.913-2.526.913-.842 0-1.979-.376-2.524-.913a.326.326 0 0 0-.232-.095z" />
                  </svg>
                  r/mountaindew
                </a>
              </li>
              <li>
                <a
                  href="https://www.hardmountaindew.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-gray-300 hover:text-[#56BC47]"
                >
                  Hard Mountain Dew
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Email: snaggysum1@gmail.com</li>
              <li>Location: Minnesota, USA</li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  />
                </svg>
                <a
                  href="https://www.instagram.com/evan_darling77/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#56BC47] transition-colors"
                >
                  @evan_darling77
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                    clipRule="evenodd"
                  />
                </svg>
                <a
                  href="https://www.linkedin.com/in/evan-darling-b2a704266/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#56BC47] transition-colors"
                >
                  Evan Darling
                </a>
              </li>
            </ul>
          </div>

          {/* Copyright */}
          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">About</h3>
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
