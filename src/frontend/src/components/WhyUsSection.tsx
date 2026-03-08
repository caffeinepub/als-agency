import { Layers, LineChart, MapPin, Zap } from "lucide-react";
import { motion } from "motion/react";

const reasons = [
  {
    icon: Zap,
    title: "Proven Reel Strategy",
    description:
      "We use tested gym-specific reel formats that convert viewers to members — hooks, transformation content, challenges, and social proof that actually drives sign-ups.",
    stat: "3x higher conversion",
  },
  {
    icon: MapPin,
    title: "Local Market Focus",
    description:
      "We specialize only in local gym marketing, not generic social media. Deep expertise in attracting members from your specific neighborhood and community.",
    stat: "Hyper-local targeting",
  },
  {
    icon: Layers,
    title: "Done-For-You System",
    description:
      "We handle everything: filming scripts, professional editing, scheduling, posting, and lead follow-up. You focus on training members while we fill your gym.",
    stat: "100% hands-off for you",
  },
  {
    icon: LineChart,
    title: "Measurable Results",
    description:
      "Every campaign is tracked with clear member acquisition and revenue growth metrics. Monthly reports show exactly what's working, with transparent ROI data.",
    stat: "Full analytics included",
  },
];

export default function WhyUsSection() {
  return (
    <section
      id="why"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.08 0.02 265) 0%, oklch(0.1 0.03 265) 100%)",
      }}
    >
      {/* Decorative element */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 opacity-8 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.2 265) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="section-eyebrow">Why ALS Agency</span>
            <h2
              className="font-display font-bold text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
            >
              Why Gyms Choose{" "}
              <span className="text-gradient-blue">ALS Agency</span>
            </h2>
            <p className="font-body text-[oklch(0.65_0.02_265)] text-lg leading-relaxed mb-8">
              We're not a general marketing agency that added gyms to our list.
              We built our entire system specifically for local fitness
              businesses.
            </p>

            {/* Featured quote */}
            <div
              className="relative p-6 rounded-2xl card-surface"
              style={{
                borderColor: "oklch(0.55 0.18 250 / 0.25)",
                boxShadow:
                  "inset 0 1px 0 oklch(1 0 0 / 0.07), 0 4px 24px oklch(0.6 0.22 250 / 0.08)",
              }}
            >
              <div
                className="absolute top-0 left-6 w-12 h-0.5"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.6 0.22 250), transparent)",
                }}
              />
              <p className="font-body text-[oklch(0.72_0.02_265)] text-base italic leading-relaxed">
                "The difference between gyms that grow and those that struggle
                is one thing: consistent, strategic content that speaks directly
                to local people ready to join."
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: "oklch(0.55 0.22 250)" }}
                >
                  A
                </div>
                <div>
                  <div className="font-body font-semibold text-white text-sm">
                    ALS Agency Team
                  </div>
                  <div className="font-body text-[oklch(0.5_0.02_265)] text-xs">
                    Gym Marketing Specialists
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  className="p-5 rounded-xl group card-surface"
                  whileHover={{
                    boxShadow:
                      "inset 0 1px 0 oklch(1 0 0 / 0.1), 0 6px 28px oklch(0.6 0.22 250 / 0.18), 0 0 0 1px oklch(0.5 0.15 250 / 0.12)",
                    y: -3,
                  }}
                >
                  <div className="w-10 h-10 rounded-lg bg-[oklch(0.6_0.22_250/0.12)] border border-[oklch(0.6_0.22_250/0.25)] flex items-center justify-center mb-4">
                    <Icon
                      className="w-5 h-5 text-[oklch(0.7_0.2_250)]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-2">
                    {reason.title}
                  </h3>
                  <p className="font-body text-[oklch(0.63_0.02_265)] text-xs leading-relaxed mb-3">
                    {reason.description}
                  </p>
                  <span className="text-xs font-semibold font-body text-[oklch(0.65_0.15_250)]">
                    → {reason.stat}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
