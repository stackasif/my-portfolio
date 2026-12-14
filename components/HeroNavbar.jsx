"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MdArrowOutward } from "react-icons/md";
import { FiX } from "react-icons/fi";

const NAV_LINKS = [
  { label: "Home", href: "#home", isPrimary: true },
  { label: "About", href: "#about", isPrimary: false },
  { label: "Projects", href: "#projects", isPrimary: false },
  { label: "Contact", href: "#contact", isPrimary: false },
];

export default function HeroNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 w-full px-gutter-lg md:px-section lg:px-page-margin pt-gutter-lg md:pt-gutter-xl"
    >
      <nav
        className="flex items-center justify-between gap-gutter-md"
        aria-label="Primary Navigation"
      >
        {/* Left Wordmark */}
        <a
          href="#home"
          className="font-display text-[20px] leading-[1.1] tracking-[1.5px] font-extrabold text-pure-white uppercase hover:text-warm-orange transition-colors duration-200"
        >
          ASIF
        </a>

        {/* Desktop & Tablet Navigation Links */}
        <div className="hidden md:flex items-center gap-gutter-xl">
          <ul className="flex items-center gap-gutter-xl">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`nav-link font-label text-[14px] leading-[1.2] tracking-[0.2px] font-semibold transition-colors duration-200 ${
                    item.isPrimary
                      ? "text-pure-white hover:text-warm-orange"
                      : "text-muted-white hover:text-pure-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <motion.a
            href="#contact"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full border border-pure-white/30 bg-deep-black/40 text-pure-white font-label text-[14px] leading-[1.2] tracking-[0.2px] font-semibold transition-colors duration-200 hover:border-warm-orange hover:bg-warm-orange/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            <span>Let&apos;s Talk</span>
            <MdArrowOutward className="text-base" aria-hidden="true" />
          </motion.a>
        </div>

        {/* Compact Mobile Navigation Controls */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            className="inline-flex items-center justify-center w-10 h-10 text-pure-white transition-colors duration-200 hover:text-warm-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            {mobileMenuOpen ? (
              <FiX className="text-2xl" aria-hidden="true" />
            ) : (
              <span className="flex flex-col items-end gap-1.5" aria-hidden="true">
                <span className="block w-6 h-[1.5px] bg-current rounded-full" />
                <span className="block w-4 h-[1.5px] bg-current rounded-full" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="md:hidden mt-gutter-md p-gutter-lg rounded-lg bg-deep-black/95 border border-pure-white/15 backdrop-blur-md"
          >
            <ul className="flex flex-col gap-gutter-md">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className={`block font-label text-[14px] leading-[1.2] tracking-[0.2px] font-semibold transition-colors duration-200 ${
                      item.isPrimary
                        ? "text-pure-white hover:text-warm-orange"
                        : "text-muted-white hover:text-pure-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-pure-white/10">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="inline-flex w-full items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full border border-pure-white/30 bg-deep-black/50 text-pure-white font-label text-[14px] leading-[1.2] tracking-[0.2px] font-semibold transition-colors duration-200 hover:border-warm-orange"
                >
                  <span>Let&apos;s Talk</span>
                  <MdArrowOutward className="text-base" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
