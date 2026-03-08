import { motion } from "motion/react";
import { Suspense, lazy } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

export default function HeroSection() {
  const handleCTA = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.18 0.08 265 / 0.6) 0%, oklch(0.08 0.02 265) 70%)",
      }}
    >
      {/* 3D Canvas background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Deep gradient overlay bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 z-10 bg-gradient-to-t from-[oklch(0.08_0.02_265)] to-transparent" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pt-32 pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.6_0.22_250/0.12)] border border-[oklch(0.6_0.22_250/0.3)] text-[oklch(0.75_0.15_250)] text-sm font-medium mb-8 font-body"
        >
          <span className="w-2 h-2 rounded-full bg-[oklch(0.7_0.22_250)] animate-pulse" />
          Digital Marketing Agency
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-display font-bold leading-tight mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          <span className="text-white">ALS</span>{" "}
          <span className="text-gradient-blue">Agency</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-body text-[oklch(0.72_0.02_265)] text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-12"
        >
          We Help Local Businesses & Gyms Grow Online Using{" "}
          <span className="text-[oklch(0.75_0.15_250)] font-semibold">
            Reels, Paid Ads & Social Media
          </span>
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            data-ocid="hero.primary_button"
            onClick={handleCTA}
            className="btn-shimmer px-10 py-4 rounded-full text-white font-display font-bold text-lg tracking-wide transition-all duration-300 glow-blue-hover"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.58 0.24 250), oklch(0.47 0.21 265))",
              boxShadow:
                "0 0 30px oklch(0.6 0.22 250 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.15)",
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Grow Your Business With Content, Ads & Social Media
          </motion.button>

          <motion.button
            onClick={() => {
              const el = document.querySelector("#services");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 rounded-full border border-[oklch(0.35_0.06_265)] text-[oklch(0.75_0.02_265)] font-body font-medium text-base hover:border-[oklch(0.6_0.22_250/0.6)] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.03 }}
          >
            See Our Services
          </motion.button>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-20 inline-flex items-center gap-0 rounded-2xl px-2 py-3 mx-auto"
          style={{
            background: "oklch(0.11 0.025 265 / 0.55)",
            border: "1px solid oklch(0.28 0.05 265 / 0.5)",
            backdropFilter: "blur(16px)",
            boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.07)",
          }}
        >
          {[
            { value: "15M+", label: "Reel Views Generated" },
            { value: "5+", label: "Local Businesses" },
            { value: "500+", label: "Leads Generated" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              {i > 0 && (
                <div
                  className="w-px h-8 mx-2 flex-shrink-0"
                  style={{ background: "oklch(0.32 0.05 265 / 0.6)" }}
                />
              )}
              <div className="text-center px-5">
                <div className="font-display font-bold text-[2rem] leading-none tracking-tight text-gradient-blue">
                  {stat.value}
                </div>
                <div className="font-body text-xs text-[oklch(0.52_0.02_265)] mt-1.5 whitespace-nowrap">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-[oklch(0.45_0.02_265)] text-xs font-body tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          className="w-0.5 h-8 bg-gradient-to-b from-[oklch(0.6_0.22_250)] to-transparent"
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        />
      </motion.div>
    </section>
  );
}
