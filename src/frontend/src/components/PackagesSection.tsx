import { Check } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    id: 1,
    name: "Basic Plan",
    label: "Starter",
    price: "₹5,000",
    features: ["8 Reels per month", "Editing + captions", "Content ideas"],
    popular: false,
    cta: "Get Started",
  },
  {
    id: 2,
    name: "Growth Plan",
    label: "Most Popular",
    price: "₹15,000",
    features: [
      "15 Reels per month",
      "Content strategy",
      "Lead generation setup",
      "WhatsApp automation",
    ],
    popular: true,
    cta: "Start Growing",
  },
];

export default function PackagesSection() {
  const handlePlanCTA = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="packages"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.1 0.03 265) 0%, oklch(0.08 0.02 265) 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.7 0.15 250) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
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
            <span className="section-eyebrow">Transparent Pricing</span>
          </div>
          <h2
            className="font-display font-bold text-white mb-5"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
          >
            Choose Your Growth Plan
          </h2>
          <p className="font-body text-[oklch(0.65_0.02_265)] text-lg max-w-2xl mx-auto leading-relaxed">
            All plans include a free consultation. We'll recommend the right
            package for your goals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              data-ocid={`packages.item.${plan.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: "easeOut",
              }}
              className={`relative rounded-2xl p-7 flex flex-col transition-all duration-300 ${
                plan.popular ? "scale-[1.03] md:scale-105" : ""
              }`}
              style={
                plan.popular
                  ? {
                      background:
                        "linear-gradient(145deg, oklch(0.13 0.035 265), oklch(0.11 0.03 265))",
                      border: "1px solid oklch(0.6 0.22 250 / 0.5)",
                      boxShadow:
                        "0 0 40px oklch(0.6 0.22 250 / 0.25), 0 0 80px oklch(0.6 0.22 250 / 0.1), inset 0 1px 0 oklch(0.7 0.18 250 / 0.15)",
                      backdropFilter: "blur(16px)",
                    }
                  : {
                      background: "oklch(0.11 0.025 265 / 0.6)",
                      border: "1px solid oklch(0.22 0.04 265 / 0.6)",
                      backdropFilter: "blur(12px)",
                    }
              }
              whileHover={
                !plan.popular
                  ? {
                      boxShadow: "0 8px 30px oklch(0.6 0.22 250 / 0.15)",
                      y: -4,
                    }
                  : {}
              }
            >
              {/* Top glow for popular */}
              {plan.popular && (
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 5%, oklch(0.7 0.22 250), oklch(0.8 0.15 220), transparent 95%)",
                  }}
                />
              )}

              {/* Label badge */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body mb-3"
                    style={
                      plan.popular
                        ? {
                            background: "oklch(0.6 0.22 250 / 0.2)",
                            border: "1px solid oklch(0.6 0.22 250 / 0.4)",
                            color: "oklch(0.8 0.15 250)",
                          }
                        : {
                            background: "oklch(0.18 0.03 265 / 0.8)",
                            border: "1px solid oklch(0.3 0.05 265 / 0.5)",
                            color: "oklch(0.65 0.02 265)",
                          }
                    }
                  >
                    {plan.label}
                  </span>
                  <h3 className="font-display font-bold text-white text-2xl">
                    {plan.name}
                  </h3>
                </div>
              </div>

              {/* Price */}
              <div className="mb-7">
                <div
                  className={`font-display font-bold text-3xl ${
                    plan.popular ? "text-gradient-blue" : "text-white"
                  }`}
                >
                  {plan.price}
                </div>
                <div className="font-body text-[oklch(0.5_0.02_265)] text-sm mt-1">
                  per month
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 font-body text-sm text-[oklch(0.68_0.02_265)]"
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={
                        plan.popular
                          ? {
                              background: "oklch(0.6 0.22 250 / 0.15)",
                              border: "1px solid oklch(0.6 0.22 250 / 0.3)",
                            }
                          : {
                              background: "oklch(0.18 0.03 265 / 0.6)",
                              border: "1px solid oklch(0.3 0.05 265 / 0.4)",
                            }
                      }
                    >
                      <Check
                        className="w-3 h-3"
                        style={{
                          color: plan.popular
                            ? "oklch(0.7 0.18 250)"
                            : "oklch(0.6 0.02 265)",
                        }}
                        strokeWidth={2.5}
                      />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.button
                onClick={handlePlanCTA}
                className="w-full py-3.5 rounded-xl font-display font-bold text-base tracking-wide transition-all duration-300"
                style={
                  plan.popular
                    ? {
                        background:
                          "linear-gradient(135deg, oklch(0.55 0.22 250), oklch(0.45 0.2 265))",
                        color: "white",
                        boxShadow: "0 4px 20px oklch(0.6 0.22 250 / 0.3)",
                      }
                    : {
                        background: "oklch(0.15 0.03 265 / 0.8)",
                        border: "1px solid oklch(0.3 0.05 265 / 0.6)",
                        color: "oklch(0.8 0.02 265)",
                      }
                }
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          className="text-center font-body text-[oklch(0.45_0.02_265)] text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          All plans include a free 30-min strategy call. No lock-in contracts.
        </motion.p>
      </div>
    </section>
  );
}
