import { Sparkles, Facebook, Instagram, Youtube, MapPin, MessageCircle } from "lucide-react";
import wifsLogo from "@/assets/wifs-logo.png";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/18K9fcRVFz/?mibextid=wwXIfr",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/wifs_india01?igsh=YjJ1ZWU2ZGJib2h6",
    Icon: Instagram,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@wifsindia?si=vV4QNNv6KGQSulCa",
    Icon: Youtube,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/917020114890",
    Icon: MessageCircle,
  },
  {
    label: "Location",
    href: "https://maps.app.goo.gl/2okbCtAd4m51MdrJ9",
    Icon: MapPin,
  },
];

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-16">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-4 bg-white/95 rounded-lg p-2.5 w-fit">
            <img src={wifsLogo} alt="WiFS - Wealth Icon Financial Solutions logo" className="h-10 w-auto object-contain" />
          </div>
          <p className="font-display text-lg font-bold mb-2">WiFS</p>
          <p className="text-xs opacity-60 mb-3">Wealth Icon Financial Solutions</p>
          <p className="text-sm opacity-70 leading-relaxed">
            Trusted insurance advisory firm. Building financial security for families &amp; Organisations since 1999.
          </p>
        </div>
        <div>
          <p className="font-semibold mb-4">Connect With Us</p>
          <div className="space-y-3 text-sm">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity group"
                aria-label={`WiFS on ${label}`}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-teal transition-colors">
                  <Icon size={16} />
                </span>
                <span>{label}</span>
              </a>
            ))}
            {/* Income Opportunities Link with Pulse */}
            <a
              href="#opportunities"
              className="flex items-center gap-2 hover:opacity-100 transition-opacity mt-4 text-teal animate-pulse-subtle"
            >
              <Sparkles size={14} />
              <span>Join Our Network (Income Opps)</span>
            </a>
          </div>
        </div>
        <div>
          <p className="font-semibold mb-4">Services</p>
          <div className="space-y-2 text-sm opacity-70">
            {["Life Insurance", "Health Insurance", "Portfolio Analysis", "Retirement Planning", "Income Opportunities"].map(s => (
              <p key={s}>{s}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-[hsl(0,0%,100%,0.1)] pt-8 text-center text-sm opacity-60">
        © {new Date().getFullYear()} WiFS - Wealth Icon Financial Solutions. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
