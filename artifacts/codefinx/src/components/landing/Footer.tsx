import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import logoUrl from "@assets/logo-removebg-preview_1777360537389.png";

export function Footer() {
  return (
    <footer id="contact" className="bg-background border-t border-border pt-20 pb-10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Company Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <img src={logoUrl} alt="Codefinx Logo" className="h-24 md:h-28 object-contain mb-6 -ml-2" />
            <p className="text-muted-foreground mb-8 max-w-sm">
              Turning visionary concepts into robust, future-ready software. Your trusted partner for enterprise digital transformation.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Codefinx (Pvt) Ltd,<br/>No. 512/1/1, Mihira Mawatha,<br/>Pannipitiya, Colombo,<br/>Sri Lanka.</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+94743549122" className="hover:text-primary transition-colors">+94 74 354 9122</a>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>codefinx@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-bold text-lg mb-6 tracking-wide">Useful Links</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {["Home", "Our Services", "Web Design", "Web Development", "Product Management", "Marketing", "Graphic Design"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Social */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg mb-6 tracking-wide">Legal</h3>
            <ul className="space-y-3 mb-8">
              {["About us", "Services", "Terms of service", "Privacy policy"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-white font-bold text-lg mb-4 tracking-wide">Follow Us</h3>
            <div className="flex gap-4">
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/company/codefinx-software/", label: "LinkedIn" },
                { icon: Facebook, href: "https://web.facebook.com/profile.php?id=61580401416268", label: "Facebook" },
                { icon: Instagram, href: "https://www.instagram.com/codefinx/", label: "Instagram" }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_15px_rgba(248,196,71,0.4)] transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-muted-foreground text-sm">
            © Copyright Codefinx All Rights Reserved
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            Engineered for the Future
          </p>
        </div>
      </div>
    </footer>
  );
}
