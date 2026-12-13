import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyJDxtzOWr5AXrWSWh25L7XbDuyCu4gpP19J5nzqwv1odiSEfKPg389eVeoMaMUE7d23A/exec";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const payload = {
      gname: form.name,
      gmail: form.email,
      cname: form.phone,
      "service-type": form.service,
      message: form.message,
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
    toast.success("Appointment request submitted! We'll contact you within 24 hours.");
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  return (
    <section id="contact" className="section-padding bg-secondary/50 pattern-grid">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-teal font-semibold text-sm tracking-[0.2em] uppercase mb-3">Get In Touch</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Book Your Appointment</h2>
          <p className="text-muted-foreground">Schedule a free consultation with our insurance experts today.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto rounded-[var(--card-radius)] overflow-hidden shadow-2xl grid lg:grid-cols-5"
        >
          {/* Deep Navy info side */}
          <div className="lg:col-span-2 p-8 md:p-10 flex flex-col justify-between" style={{ background: "#093a72" }}>
            <div>
              <h3 className="font-display text-2xl font-bold mb-2" style={{ color: "white" }}>Call Us Directly</h3>
              <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.7)" }}>
                Prefer to speak directly? Reach Dr. Anil Kulkarni for immediate, personalized insurance guidance.
              </p>
              <div className="space-y-7">
                {[
                  { icon: Phone, label: "+91 7020114890", sub: "Dr. Anil Kulkarni - Direct Line" },
                  { icon: Mail, label: "wifsindia1@gmail.com", sub: "Email Us" },
                  { icon: MapPin, label: "Nashik, Maharashtra", sub: "Office Location" },
                  { icon: Clock, label: "Mon - Sat: 10AM - 7PM", sub: "Business Hours" },
                ].map(item => (
                  <div key={item.sub} className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg flex-shrink-0" style={{ background: "rgba(255,255,255,0.1)" }}>
                      <item.icon size={18} style={{ color: "#00a3bc" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "white" }}>{item.label}</p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                © {new Date().getFullYear()} WiFS - Wealth Icon Financial Solutions
              </p>
            </div>
          </div>

          {/* White form side */}
          <div className="lg:col-span-3 glass-panel p-8 md:p-10">
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">Request a Callback</h3>
            <p className="text-muted-foreground text-sm mb-8">Fill in your details and we'll reach out within 24 hours.</p>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle className="w-16 h-16 text-teal mb-4" />
                <h4 className="font-display text-xl font-bold text-foreground mb-2">Thank You!</h4>
                <p className="text-muted-foreground">Your appointment request has been submitted. We'll contact you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="timestamp" value={new Date().toISOString()} readOnly />

                <FloatingInput name="gname" label="Full Name *" value={form.name} onChange={v => update("name", v)} />
                <FloatingInput name="gmail" label="Email Address *" value={form.email} onChange={v => update("email", v)} type="email" />
                <FloatingInput name="cname" label="Phone Number *" value={form.phone} onChange={v => update("phone", v)} type="tel" />

                {/* Service dropdown */}
                <div className="relative">
                  <select
                    name="service-type"
                    value={form.service}
                    onChange={e => update("service", e.target.value)}
                    className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all appearance-none cursor-pointer focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                    style={{ borderColor: "hsl(var(--border))" }}
                  >
                    <option value="">Select a service...</option>
                    <option value="Life Insurance">Life Insurance</option>
                    <option value="Health Insurance">Health Insurance</option>
                    <option value="Portfolio Analysis">Portfolio Analysis</option>
                  </select>
                  <label className="absolute left-4 top-1.5 text-[0.7rem] text-teal pointer-events-none font-medium">
                    Service Type
                  </label>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                </div>

                {/* Message textarea */}
                <div className="floating-label-group">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={e => update("message", e.target.value)}
                    placeholder=" "
                    rows={3}
                    className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all resize-none focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
                    style={{ borderColor: "hsl(var(--border))" }}
                  />
                  <label className="!top-1.5 !transform-none !text-[0.7rem]" style={{ color: form.message ? "hsl(var(--teal))" : undefined }}>
                    Message (Optional)
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-shine w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-teal text-teal-foreground font-semibold text-base hover:shadow-[0_8px_30px_hsl(189,100%,37%,0.4)] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                  <Send size={18} /> {sending ? "Sending..." : "Submit Request"}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FloatingInput = ({ label, value, onChange, type = "text", name }: { label: string; value: string; onChange: (v: string) => void; type?: string; name?: string }) => (
  <div className="floating-label-group">
    <input
      name={name}
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder=" "
      className="w-full px-4 pt-6 pb-2 rounded-lg border bg-card text-foreground outline-none transition-all focus:border-teal focus:shadow-[0_0_0_3px_hsl(189,100%,37%,0.15)]"
      style={{ borderColor: "hsl(var(--border))" }}
    />
    <label>{label}</label>
  </div>
);

export default ContactSection;
