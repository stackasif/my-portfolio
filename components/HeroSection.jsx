"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { MdArrowOutward } from "react-icons/md";
import { FiArrowDown } from "react-icons/fi";
import HeroNavbar from "./HeroNavbar";
import LiquidBackground from "./LiquidBackground";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (event) => {
      const xOffset = (event.clientX / window.innerWidth - 0.5) * -14;
      const yOffset = (event.clientY / window.innerHeight - 0.5) * -10;
      mouseX.set(xOffset);
      mouseY.set(yOffset);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-deep-black flex flex-col justify-between"
    >
      {/* Background Portrait Layer (Preserves Original Face, Pose, Sunglasses & Proportions) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1.03, 1.06, 1.03],
                  x: ["0%", "-0.5%", "0%"],
                  y: ["0%", "-0.5%", "0%"],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative w-full h-full will-change-transform"
        >
          <Image
            src="/images/hero-portrait.jpg"
            alt="Portrait of Asif Ansari backlit by a warm amber arc"
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-[56%_center] md:object-center brightness-110 contrast-105"
          />
          <LiquidBackground imageSrc="/images/hero-portrait.jpg" />
        </motion.div>
      </motion.div>

      {/* Subtle Blurred Orange Glow on the Left Side */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 lighting-left-glow blur-2xl opacity-85 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Deep Reddish-Black Vignette & Readability Gradients */}
      <div
        className="absolute inset-0 lighting-vignette pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 lighting-right-scrim pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Left-Side Full Background Glassmorphism (up to center vertical divider) */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-1/2 hero-left-glass pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Subtle Center Vertical Divider (Editorial Split) */}
      <div
        className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px vertical-hairline pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Minimal Top Navigation Bar */}
      <HeroNavbar />

      {/* Editorial Split Hero Content */}
      <main className="relative z-20 flex-1 flex items-center lg:items-end w-full px-gutter-lg md:px-section lg:px-page-margin py-gutter-xl lg:pb-section lg:pt-section">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start lg:items-end">
          {/* Left Side: Dominant Hero Typography */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-xs md:gap-gutter-sm lg:pr-gutter-xl">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-headline text-[18px] sm:text-[22px] md:text-[28px] leading-[1.2] tracking-[-0.5px] font-normal text-pure-white/90"
            >
              Hey, I&apos;m
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-[64px] sm:text-[96px] md:text-[120px] lg:text-[148px] leading-[0.9] tracking-[-2px] lg:tracking-[-5px] font-extrabold text-pure-white select-none"
            >
              ASIF
            </motion.h1>
          </div>

          {/* Right Side: Supporting Description & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full lg:col-span-6 flex flex-col items-start lg:pl-section gap-gutter-lg max-w-lg lg:justify-self-end"
          >
            <p className="font-body text-[15px] sm:text-[16px] leading-[1.6] font-normal text-pure-white/90 text-pretty">
              Full-Stack Developer building modern web experiences with React,
              Next.js and the MERN stack.
            </p>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-gutter-md">
              <motion.a
                href="#projects"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { y: 0 }}
                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 sm:py-3 rounded-full bg-warm-orange text-pure-white font-label text-[14px] leading-[1.2] tracking-[0.2px] font-semibold transition-colors duration-200 hover:bg-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
              >
                <span>View My Work</span>
                <MdArrowOutward className="text-base" aria-hidden="true" />
              </motion.a>

              <motion.a
                href="#about"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { y: 0 }}
                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 sm:py-3 rounded-full bg-dark-brown/75 border border-pure-white/25 text-pure-white font-label text-[14px] leading-[1.2] tracking-[0.2px] font-semibold transition-colors duration-200 hover:bg-pure-white/10 hover:border-pure-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white active:bg-pure-white/15"
              >
                <span>About Me</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bottom Information Bar */}
      <motion.footer
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full px-gutter-lg md:px-section lg:px-page-margin pb-gutter-lg md:pb-gutter-xl"
      >
        <div className="border-t border-pure-white/15 pt-gutter-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <span className="font-label text-[12px] leading-[1.2] tracking-[1.6px] font-medium uppercase text-muted-white">
            FULL-STACK DEVELOPER
          </span>

          <span className="font-label text-[12px] leading-[1.2] tracking-[1.6px] font-medium uppercase text-muted-white/90">
            MERN STACK · NEXT.JS · JAVASCRIPT
          </span>

          <a
            href="#projects"
            className="inline-flex items-center gap-gutter-sm font-label text-[12px] leading-[1.2] tracking-[1.6px] font-medium uppercase text-pure-white/85 hover:text-warm-orange transition-colors duration-200"
          >
            <span className="leading-none">SCROLL TO EXPLORE</span>
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, 4, 0], opacity: [0.75, 1, 0.75] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
              className="inline-flex items-center leading-none"
              aria-hidden="true"
            >
              <FiArrowDown className="text-sm" />
            </motion.span>
          </a>
        </div>
      </motion.footer>
    </section>
  );
}
