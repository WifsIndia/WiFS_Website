import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Briefcase, Users, Crown, Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyJDxtzOWr5AXrWSWh25L7XbDuyCu4gpP19J5nzqwv1odiSEfKPg389eVeoMaMUE7d23A/exec";

const models = [
  {
    icon: Briefcase,
    title: "Employment",
    tag: "Full-time",
    desc: "Full-time professional roles within our office with structured growth, salary, and benefits.",
  },
  {
    icon: Users,
    title: "Agency / Leadership",
    tag: "Part-time",
    desc: "Flexible part-time partnership ideal for independent consultants seeking commission-based income with a clear path to leadership.",
  },
  {
    icon: Crown,
    title: "Wealth Partnership",
    tag: "Partnership",
    desc: "Build and manage your own team of advisors — a high-value partnership model with leadership rewards and long-term wealth creation.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const IncomeOpportunitiesSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", role: "", experience: "" });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.role) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const payload = {
      form_type: "Income Opportunity Application",
      recruiter_name: form.name,
      recruiter_phone: form.phone,
      gmail: form.email,
      preferred_role: form.role,
      experience: form.experience,
      timestamp,
    };

    // Optimistic submission — fire request without awaiting for instant UX
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch((err) => console.error("Background sync error:", err));

    setSubmitted(true);
    setSending(false);
    toast.success("Application Received! Our recruitment team will contact you shortly.");
    setForm({ name: "", phone: "", email: "", role: "", experience: "" });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="opportunities" className="section-padding pattern-grid relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background to-teal/5" />
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-teal/10 blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl -z-10" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Grow With Us
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Professional Income Opportunities
          </h2>
          <p className="text-muted-foreground">
            Join a 25+ years legacy of financial excellence. We offer flexible partnership models
            tailored to Boost your career goals.
          </p>
        </div>

        {/* Three model cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16"
        >
          {models.map((m) => (
            <motion.div
              key={m.title}
              variants={item}
              className="hover-lift group relative p-8 rounded-[var(--card-radius)] bg-card/60 backdrop-blur-sm shadow-sm"
            >
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-teal/10 text-teal text-[10px] font-bold uppercase tracking-wider">
                {m.tag}
              </div>
              <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center mb-6 group-hover:bg-teal transition-colors duration-500">
                <m.icon className="w-7 h-7 text-teal group-hover:text-teal-foreground transition-colors duration-500" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {m.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Recruitment Form - Clean Glass */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel max-w-3xl mx-auto rounded-[var(--card-radius)] p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Apply for an Opportunity
            </h3>
            <p className="text-muted-foreground text-sm">
              Submit your details and our recruitment team will reach out within 24 hours.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <CheckCircle className="w-16 h-16 text-teal mb-4" />
              <h4 className="font-display text-xl font-bold text-foreground mb-2">
                Application Received!
              </h4>
              <p className="text-muted-foreground">
                Our recruitment team will contact you shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
              <div className="floating-label-group">
                <input
                  name="recruiter_name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder=" "
                  className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                  style={{ borderColor: "hsl(var(--border))" }}
                />
                <label>Full Name *</label>
              </div>

              <div className="floating-label-group">
                <input
                  name="recruiter_phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder=" "
                  className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                  style={{ borderColor: "hsl(var(--border))" }}
                />
                <label>Mobile Number *</label>
              </div>

              <div className="floating-label-group">
                <input
                  name="recruiter_email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder=" "
                  className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                  style={{ borderColor: "hsl(var(--border))" }}
                />
                <label>Email Address *</label>
              </div>

              <div className="relative">
                <select
                  name="preferred_role"
                  value={form.role}
                  onChange={(e) => update("role", e.target.value)}
                  className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all appearance-none cursor-pointer focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                  style={{ borderColor: "hsl(var(--border))" }}
                >
                  <option value="">Select a role...</option>
                  <option value="Full-time Employment">Full-time Employment</option>
                  <option value="Agency / Leadership">Agency / Leadership</option>
                  <option value="Wealth Partnership">Wealth Partnership</option>
                </select>
                <label className="absolute left-4 top-1.5 text-[0.7rem] text-teal pointer-events-none font-medium">
                  Preferred Role *
                </label>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="floating-label-group">
                <input
                  name="experience"
                  type="text"
                  value={form.experience}
                  onChange={(e) => update("experience", e.target.value)}
                  placeholder=" "
                  className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                  style={{ borderColor: "hsl(var(--border))" }}
                />
                <label>Experience (e.g. 2 years sales)</label>
              </div>

              <div className="md:col-span-2 mt-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-shine w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-teal text-teal-foreground font-semibold text-base hover:shadow-[0_8px_30px_hsl(189,100%,37%,0.4)] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                  <Send size={18} /> {sending ? "Sending..." : "Submit Application"}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default IncomeOpportunitiesSection;
