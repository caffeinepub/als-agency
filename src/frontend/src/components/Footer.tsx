import { motion } from "motion/react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.06 0.02 265) 0%, oklch(0.05 0.015 265) 100%)",
        borderColor: "oklch(0.18 0.035 265)",
      }}
    >
      {/* Decorative top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-0.5 opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.55 0.2 265), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-white text-base"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.55 0.22 250), oklch(0.45 0.2 265))",
                  boxShadow: "0 0 20px oklch(0.6 0.22 250 / 0.3)",
                }}
              >
                A
              </div>
              <span className="font-display font-bold text-xl text-white">
                ALS Agency
              </span>
            </div>
            <p className="font-body text-[oklch(0.5_0.02_265)] text-sm leading-relaxed max-w-xs">
              Growing Local Businesses Online
            </p>
            <p className="font-body text-[oklch(0.42_0.02_265)] text-xs mt-3">
              ALS Agency helps local businesses and gyms grow online using reels
              marketing, social media growth, paid ads and lead generation
              systems.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-widest">
              Navigate
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="font-body text-[oklch(0.5_0.02_265)] hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-widest">
              Connect With Us
            </h4>
            <div className="flex flex-col gap-3">
              <motion.a
                href="https://instagram.com/als_content_studio"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram.link"
                className="flex items-center gap-3 px-4 py-3 rounded-xl group transition-all duration-300"
                style={{
                  background: "oklch(0.11 0.025 265 / 0.6)",
                  border: "1px solid oklch(0.22 0.04 265 / 0.5)",
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 4px 20px oklch(0.65 0.2 330 / 0.2)",
                  borderColor: "oklch(0.65 0.2 330 / 0.4)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
                  }}
                >
                  <SiInstagram className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-body font-semibold text-white text-sm">
                    Follow Us
                  </div>
                  <div className="font-body text-[oklch(0.45_0.02_265)] text-xs">
                    @als_content_studio
                  </div>
                </div>
              </motion.a>

              <motion.a
                href="https://wa.me/9178380056022"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp.link"
                className="flex items-center gap-3 px-4 py-3 rounded-xl group transition-all duration-300"
                style={{
                  background: "oklch(0.11 0.025 265 / 0.6)",
                  border: "1px solid oklch(0.22 0.04 265 / 0.5)",
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 4px 20px oklch(0.7 0.2 150 / 0.2)",
                  borderColor: "oklch(0.7 0.2 150 / 0.4)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "#25d366" }}
                >
                  <SiWhatsapp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-body font-semibold text-white text-sm">
                    Message Us
                  </div>
                  <div className="font-body text-[oklch(0.45_0.02_265)] text-xs">
                    +91 78380 056022
                  </div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid oklch(0.18 0.03 265 / 0.6)" }}
        >
          <p className="font-body text-[oklch(0.38_0.02_265)] text-xs">
            © {year} ALS Agency. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[oklch(0.38_0.02_265)] text-xs hover:text-[oklch(0.55_0.02_265)] transition-colors duration-200"
          >
            Built with ❤ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
