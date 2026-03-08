import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useSubmitLead } from "../hooks/useQueries";

interface FormData {
  name: string;
  phone: string;
  gymName: string;
  email: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    gymName: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const { mutate: submitLead, isPending, isError, reset } = useSubmitLead();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (isError) reset();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitLead(
      {
        name: form.name,
        phone: form.phone,
        gymName: form.gymName,
        email: form.email,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm({ name: "", phone: "", gymName: "", email: "" });
        },
      },
    );
  };

  const fields = [
    {
      name: "name",
      label: "Your Name",
      placeholder: "John Smith",
      type: "text",
      icon: User,
      ocid: "contact_form.name.input",
      autoComplete: "name",
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "+1 (555) 000-0000",
      type: "tel",
      icon: Phone,
      ocid: "contact_form.phone.input",
      autoComplete: "tel",
    },
    {
      name: "gymName",
      label: "Gym Name",
      placeholder: "FitLife Gym",
      type: "text",
      icon: Building2,
      ocid: "contact_form.gym.input",
      autoComplete: "organization",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "john@fitlifegym.com",
      type: "email",
      icon: Mail,
      ocid: "contact_form.email.input",
      autoComplete: "email",
    },
  ] as const;

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.08 0.02 265) 0%, oklch(0.06 0.02 265) 100%)",
      }}
    >
      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.55 0.2 265) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <span className="section-eyebrow">Free Consultation</span>
          </div>
          <h2
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
          >
            Grow Your Business <span className="text-gradient-blue">Today</span>
          </h2>
          <p className="font-body text-[oklch(0.6_0.02_265)] text-lg">
            Book your free consultation — no commitment, just results.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-2xl p-8 md:p-10 card-surface"
          style={{
            background: "oklch(0.12 0.03 265 / 0.85)",
            borderColor: "oklch(0.32 0.06 265 / 0.4)",
            boxShadow:
              "inset 0 1px 0 oklch(1 0 0 / 0.08), 0 24px 64px oklch(0.05 0.01 265 / 0.55), 0 0 80px oklch(0.55 0.2 265 / 0.06)",
          }}
        >
          {/* Top accent */}
          <div
            className="absolute top-0 left-8 right-8 h-0.5"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.6 0.22 250), transparent)",
            }}
          />

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                data-ocid="contact_form.success_state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center py-12"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{
                    background: "oklch(0.6 0.22 250 / 0.15)",
                    border: "2px solid oklch(0.6 0.22 250 / 0.4)",
                    boxShadow: "0 0 40px oklch(0.6 0.22 250 / 0.3)",
                  }}
                >
                  <CheckCircle2 className="w-10 h-10 text-[oklch(0.7_0.2_250)]" />
                </div>
                <h3 className="font-display font-bold text-white text-2xl mb-3">
                  You're All Set!
                </h3>
                <p className="font-body text-[oklch(0.65_0.02_265)] text-lg mb-8">
                  We'll be in touch within 24 hours!
                </p>
                <p className="font-body text-[oklch(0.5_0.02_265)] text-sm">
                  Check your inbox and WhatsApp for our message.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-2.5 rounded-full border border-[oklch(0.35_0.05_265)] text-[oklch(0.6_0.02_265)] font-body text-sm hover:text-white hover:border-[oklch(0.5_0.05_265)] transition-all duration-200"
                >
                  Submit Another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Error state */}
                <AnimatePresence>
                  {isError && (
                    <motion.div
                      data-ocid="contact_form.error_state"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-3 p-4 rounded-xl mb-6"
                      style={{
                        background: "oklch(0.62 0.22 29 / 0.12)",
                        border: "1px solid oklch(0.62 0.22 29 / 0.3)",
                      }}
                    >
                      <AlertCircle className="w-5 h-5 text-[oklch(0.7_0.2_29)] flex-shrink-0" />
                      <p className="font-body text-[oklch(0.72_0.1_29)] text-sm">
                        Something went wrong. Please try again.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                  {fields.map((field) => {
                    const Icon = field.icon;
                    return (
                      <div key={field.name} className="flex flex-col gap-1.5">
                        <label
                          htmlFor={field.name}
                          className="font-body text-[oklch(0.72_0.02_265)] text-sm font-medium"
                        >
                          {field.label}
                        </label>
                        <div className="relative">
                          <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.45_0.03_265)] pointer-events-none" />
                          <input
                            id={field.name}
                            name={field.name}
                            type={field.type}
                            value={form[field.name as keyof FormData]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            autoComplete={field.autoComplete}
                            required
                            data-ocid={field.ocid}
                            className="w-full pl-10 pr-4 py-3.5 rounded-xl font-body text-sm text-white placeholder:text-[oklch(0.38_0.02_265)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[oklch(0.6_0.22_250/0.5)] hover:border-[oklch(0.38_0.07_265)]"
                            style={{
                              background: "oklch(0.085 0.02 265 / 0.9)",
                              border: "1px solid oklch(0.24 0.045 265 / 0.8)",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Loading state indicator */}
                {isPending && (
                  <div
                    data-ocid="contact_form.loading_state"
                    className="flex items-center justify-center gap-2 py-2 mb-4"
                  >
                    <Loader2 className="w-4 h-4 text-[oklch(0.65_0.2_250)] animate-spin" />
                    <span className="font-body text-[oklch(0.55_0.02_265)] text-sm">
                      Submitting...
                    </span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  data-ocid="contact_form.submit_button"
                  disabled={isPending}
                  className="w-full py-4 rounded-xl text-white font-display font-bold text-lg tracking-wide transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.22 250), oklch(0.45 0.2 265))",
                    boxShadow: "0 4px 24px oklch(0.6 0.22 250 / 0.3)",
                  }}
                  whileHover={!isPending ? { scale: 1.02, y: -1 } : {}}
                  whileTap={!isPending ? { scale: 0.98 } : {}}
                >
                  {isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Booking...
                    </span>
                  ) : (
                    "Book Free Consultation"
                  )}
                </motion.button>

                <p className="font-body text-[oklch(0.42_0.02_265)] text-xs text-center mt-4">
                  Free consultation · No commitment · Response within 24 hours
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
