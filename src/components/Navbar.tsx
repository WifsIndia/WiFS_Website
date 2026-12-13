import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import wifsLogo from "@/assets/wifs-logo.png";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Partners", href: "#partners" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("hero");
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // Scroll spy
  useEffect(() => {
    const sections = navLinks.map(l => document.getElementById(l.href.slice(1))).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Scroll progress
  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      if (!bar) return;
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div id="scroll-progress" />
      <nav className="glass-nav fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
          <a href="#hero" className="flex items-center gap-2.5">
            <img
              src={wifsLogo}
              alt="WiFS - Wealth Icon Financial Solutions logo"
              className="h-9 w-auto object-contain"
            />
            <span className="hidden sm:inline font-display text-base font-semibold text-foreground tracking-tight">
              WiFS
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-underline text-sm font-medium transition-colors ${
                  active === l.href.slice(1)
                    ? "text-teal is-active"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wifs-employee-agent-portal-hvzb.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center px-4 py-2 rounded-lg bg-teal text-teal-foreground font-semibold text-sm hover:shadow-[0_8px_25px_hsl(189,100%,37%,0.4)]"
            >
              Employee Portal
            </a>
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-lg bg-secondary text-secondary-foreground" aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2" aria-label="Menu">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden glass-nav border-t"
            >
              <div className="flex flex-col gap-2 p-4">
                {navLinks.map(l => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      active === l.href.slice(1) ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href="https://wifs-employee-agent-portal-hvzb.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-shine mt-1 inline-flex items-center justify-center py-2 px-3 rounded-lg bg-teal text-teal-foreground font-semibold text-sm"
                >
                  Employee Portal
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
