import {
  BarChart2,
  Film,
  MessageCircle,
  Target,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Film,
    title: "Reels Content Creation",
    description:
      "We create engaging short-form video content that builds your brand, drives reach, and brings in more customers.",
    highlight: "High-converting reels",
  },
  {
    icon: TrendingUp,
    title: "Social Media Growth",
    description:
      "Strategic account management and growth across Instagram and other platforms with consistent, optimized posting.",
    highlight: "Consistent growth",
  },
  {
    icon: Target,
    title: "Lead Generation System",
    description:
      "A fully automated funnel that turns viewers into leads and bookings for your business.",
    highlight: "500+ leads generated",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Business Setup",
    description:
      "Professional WhatsApp Business setup with automated responses and lead nurturing to convert inquiries into customers.",
    highlight: "Automated follow-ups",
  },
  {
    icon: BarChart2,
    title: "Paid Ads Setup",
    description:
      "Targeted paid advertising campaigns on Meta and Instagram to reach your ideal local audience and drive measurable results.",
    highlight: "Targeted ad campaigns",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section-padding relative"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.08 0.02 265) 0%, oklch(0.09 0.025 265) 100%)",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.7 0.1 250) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.1 250) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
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
            <span className="section-eyebrow">What We Do</span>
          </div>
          <h2
            className="font-display font-bold text-white mb-5 leading-tight"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
          >
            Our Services
          </h2>
          <p className="font-body text-[oklch(0.65_0.02_265)] text-lg max-w-2xl mx-auto leading-relaxed">
            Everything your business needs to grow online and attract more
            customers.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                data-ocid={`services.item.${i + 1}`}
                variants={cardVariants}
                className="group relative card-surface rounded-2xl p-8 cursor-default"
                whileHover={{
                  boxShadow:
                    "inset 0 1px 0 oklch(1 0 0 / 0.1), 0 12px 48px oklch(0.6 0.22 250 / 0.22), 0 0 0 1px oklch(0.55 0.18 250 / 0.2)",
                  y: -4,
                }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[oklch(0.6_0.22_250/0.2)] to-[oklch(0.5_0.18_265/0.1)] border border-[oklch(0.6_0.22_250/0.3)] flex items-center justify-center mb-6 group-hover:shadow-glow-sm transition-all duration-300">
                  <Icon
                    className="w-7 h-7 text-[oklch(0.7_0.2_250)]"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-white text-xl mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="font-body text-[oklch(0.65_0.02_265)] text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Highlight badge */}
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[oklch(0.6_0.22_250/0.1)] border border-[oklch(0.6_0.22_250/0.2)] text-[oklch(0.7_0.15_250)] text-xs font-medium font-body">
                  ✦ {service.highlight}
                </span>

                {/* Corner decoration */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(circle at top right, oklch(0.6 0.22 250 / 0.06), transparent 70%)",
                    borderRadius: "0 1rem 0 0",
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
