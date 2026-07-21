"use client";

import dynamic from "next/dynamic";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import Navbar from "../layout/Navbar";
import Grid from "../background/Grid";
import MouseGlow from "../background/MouseGlow";
import GoldButton from "../ui/GoldButton";
import HeroStats from "./HeroStats";

const Particles = dynamic(
  () => import("../background/Particles"),
  {
    ssr: false,
  }
);

const AISphere = dynamic(
  () => import("../background/AISphere"),
  {
    ssr: false,
  }
);

export default function Hero() {
  const { scrollYProgress } = useScroll();

  /* ---------------- HERO ANIMATION ---------------- */

  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.25],
    [1, 0]
  );

  const heroScale = useTransform(
    scrollYProgress,
    [0, 0.25],
    [1, 0.92]
  );

  const heroY = useTransform(
    scrollYProgress,
    [0, 0.25],
    [0, -80]
  );

  return (
    <section className="relative h-[260vh] bg-[#050505]">

      {/* Sticky Scene */}

      <div className="sticky top-0 h-screen overflow-hidden">

        {/* ===========================
            BACKGROUND LAYERS
        ============================ */}

        <Grid />

        <MouseGlow />

        <Particles />

        {/* AI Sphere */}

        <div className="absolute inset-0 z-10">
          <AISphere />
        </div>

        {/* Gold Ambient Glow */}

        <div
          className="
          absolute
          inset-0
          z-0
          bg-[radial-gradient(circle_at_center,rgba(212,175,55,.08),transparent_65%)]
        "
        />

        <div
          className="
          absolute
          left-1/2
          top-1/2
          z-0
          h-[900px]
          w-[900px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D4AF37]/5
          blur-[240px]
        "
        />

        {/* Navigation */}

        <Navbar />

        {/* ===================================================
              HERO CONTENT
              (PART 2 STARTS FROM HERE)
        =================================================== */}

        <motion.div
          style={{
            opacity: heroOpacity,
            scale: heroScale,
            y: heroY,
          }}
          className="
            absolute
            inset-0
            z-30
            flex
            flex-col
            items-center
            justify-center
            px-6
            text-center
          "
        >
            {/* Eyebrow */}

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="
              mb-6
              uppercase
              tracking-[1em]
              text-[#D4AF37]/70
            "
          >
            Financial Intelligence Platform
          </motion.p>

          {/* Main Title */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              shimmer-text
              bg-gradient-to-b
              from-[#fffef6]
              via-[#f8de7a]
              to-[#a67910]
              bg-clip-text
              text-transparent
              font-black
              leading-none
              tracking-[0.15em]
              text-6xl
              md:text-[9rem]
              xl:text-[10rem]
            "
          >
            FINTRACE
          </motion.h1>

          {/* Subtitle */}

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 0.8,
            }}
            className="
              mx-auto
              mt-10
              max-w-3xl
              text-xl
              leading-relaxed
              text-neutral-400
            "
          >
            AI-powered financial investigation platform that detects fraud,
            visualizes transaction networks, and accelerates investigations
            with enterprise-grade intelligence.
          </motion.p>

          {/* CTA */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
            }}
            className="mt-14"
          >
          </motion.div>

          {/* Stats */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 1,
            }}
            className="
              mt-20
              w-full
              max-w-5xl
            "
          >
            <HeroStats />
          </motion.div>
                  </motion.div>

        {/* Bottom Fade */}
        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-0
            right-0
            h-48
            bg-gradient-to-b
            from-transparent
            to-[#050505]
          "
        />

      </div>
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#050505]" />
    </section>
  );
}