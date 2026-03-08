import { motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.08_0.02_265/0.85)] backdrop-blur-xl border-b border-[oklch(0.22_0.04_265)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ scale: 1.03 }}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[oklch(0.6_0.22_250)] to-[oklch(0.45_0.2_265)] flex items-center justify-center">
            <span className="text-white font-display font-bold text-sm">A</span>
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">
            ALS Agency
          </span>
        </motion.div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.href}
              data-ocid={`nav.link.${i + 1}`}
              onClick={() => handleNavClick(link.href)}
              className="text-[oklch(0.7_0.02_265)] hover:text-white transition-colors duration-200 font-body text-sm font-medium tracking-wide"
              whileHover={{ y: -1 }}
            >
              {link.label}
            </motion.button>
          ))}
          <motion.button
            onClick={() => handleNavClick("#contact")}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-[oklch(0.55_0.22_250)] to-[oklch(0.65_0.2_240)] text-white text-sm font-semibold font-body hover:shadow-glow-sm transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started
          </motion.button>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-[oklch(0.09_0.025_265/0.97)] backdrop-blur-xl border-t border-[oklch(0.22_0.04_265)] px-6 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link, i) => (
            <button
              type="button"
              key={link.href}
              data-ocid={`nav.link.${i + 1}`}
              onClick={() => handleNavClick(link.href)}
              className="text-left text-[oklch(0.75_0.02_265)] hover:text-white transition-colors duration-200 font-body text-base font-medium py-1"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick("#contact")}
            className="w-full px-5 py-3 rounded-full bg-gradient-to-r from-[oklch(0.55_0.22_250)] to-[oklch(0.65_0.2_240)] text-white text-sm font-semibold font-body"
          >
            Get Started
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}
