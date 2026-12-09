"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HIDE_CHROME_PATHS, CONTACT_EMAIL } from "@/lib/site";

const footerLinkClass = "text-base text-gray-300 hover:text-[#56BC47]";

const Footer = () => {
  const pathname = usePathname();

  if (HIDE_CHROME_PATHS.has(pathname)) {
    return null;
  }

  return (
    <footer className="bg-black/80 backdrop-blur-sm border-t border-[#56BC47]/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">Quick Links</h3>
            <ul className="space-y-4">
              {[
                ["/", "Home"],
                ["/flavors", "Flavors"],
                ["/liquor", "Liquor"],
                ["/promotions", "Promotions"],
                ["/calendar", "Calendar"],
                ["/about", "About"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={footerLinkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">Resources</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://www.mountaindew.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Official Mountain Dew
                </a>
              </li>
              <li>
                <a
                  href="https://mountaindew.fandom.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Mountain Dew Wiki
                </a>
              </li>
              <li>
                <a
                  href="https://www.reddit.com/r/mountaindew/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLinkClass} flex items-center gap-2`}
                >
                  r/mountaindew
                </a>
              </li>
              <li>
                <a
                  href="https://www.hardmountaindew.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  Hard Mountain Dew
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#56BC47] font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#56BC47] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>Location: Minnesota, USA</li>
              <li>
                <a
                  href="https://www.instagram.com/evan_darling77/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#56BC47] transition-colors"
                >
                  Instagram @evan_darling77
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/evan-darling-b2a704266/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#56BC47] transition-colors"
                >
                  LinkedIn — Evan Darling
                </a>
              </li>
            </ul>
          </div>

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
