import { Eye, Target, Users } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 15, suffix: "M+", label: "Reel Views Generated", icon: Eye },
  { value: 5, suffix: "+", label: "Local Businesses Worked With", icon: Users },
  { value: 500, suffix: "+", label: "Leads Generated", icon: Target },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function ResultsSection() {
  return (
    <section
      id="results"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.025 265) 0%, oklch(0.08 0.02 265) 100%)",
      }}
    >
      {/* Glow bg */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.6 0.22 250) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <span className="section-eyebrow">Proven Track Record</span>
          </div>
          <h2
            className="font-display font-bold text-white mb-5"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
          >
            Real Results for Real Businesses
          </h2>
          <p className="font-body text-[oklch(0.65_0.02_265)] text-lg max-w-2xl mx-auto leading-relaxed">
            Numbers don't lie. Here's what we've achieved for local businesses.
          </p>
        </motion.div>

        {/* Stat counters */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                className="text-center p-6 rounded-2xl card-surface"
              >
                <div className="flex justify-center mb-3">
                  <Icon
                    className="w-6 h-6 text-[oklch(0.65_0.2_250)]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="font-display font-bold text-4xl text-gradient-blue mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-body text-[oklch(0.55_0.02_265)] text-sm">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Reel Performance Screenshots */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-4">
            <h3
              className="font-display font-bold text-white mb-3"
              style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
            >
              Real Reel Performance Results
            </h3>
            <p className="font-body text-[oklch(0.55_0.02_265)] text-sm max-w-xl mx-auto">
              These are real reel results generated through our content strategy
              and editing approach.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
            {[
              {
                src: "/assets/uploads/IMG_0233-1.PNG",
                views: "6.1M Views",
                alt: "Instagram reel with 6.1M views",
              },
              {
                src: "/assets/uploads/IMG_0231-2.PNG",
                views: "5.8M Views",
                alt: "Instagram reel with 5.8M views",
              },
              {
                src: "/assets/uploads/IMG_0232-3.PNG",
                views: "2.4M Views",
                alt: "Instagram reel with 2.4M views",
              },
            ].map((reel, i) => (
              <motion.div
                key={reel.views}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                className="relative rounded-2xl overflow-hidden card-surface group"
                style={{
                  border: "1px solid oklch(0.22 0.04 265 / 0.6)",
                }}
              >
                <div className="relative aspect-[9/16] overflow-hidden">
                  <img
                    src={reel.src}
                    alt={reel.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, oklch(0.05 0.02 265 / 0.85) 0%, transparent 50%)",
                    }}
                  />
                  {/* Views badge */}
                  <div
                    className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full"
                    style={{
                      background: "oklch(0.1 0.025 265 / 0.85)",
                      border: "1px solid oklch(0.6 0.22 250 / 0.4)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <span className="font-display font-bold text-[oklch(0.75_0.22_250)] text-sm">
                      {reel.views}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
