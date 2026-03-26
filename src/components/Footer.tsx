import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold">
              Kampung <span className="text-gold italic">Connective</span> Rawit
            </h3>
            <p className="text-primary-foreground/70 text-sm font-body leading-relaxed">
              Where Village Nature Meets Perfection. A premium reimagining of Singkawang's legendary rice-field village heritage.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/10 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/10 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/10 transition-colors">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-label text-gold">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { name: "Home", path: "/" },
                { name: "Our Story", path: "/story" },
                { name: "Signature Menu", path: "/menu" },
                { name: "Beverages", path: "/beverages" },
                { name: "Gallery", path: "/gallery" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-primary-foreground/60 hover:text-gold transition-colors font-body"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-label text-gold">Contact</h4>
            <div className="space-y-3 text-sm text-primary-foreground/60 font-body">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>Jl. Raya Singkawang, Singkawang, West Kalimantan, Indonesia</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <span>+62 812 3456 7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <span>hello@kampungrawit.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-label text-gold">Opening Hours</h4>
            <div className="space-y-2 text-sm text-primary-foreground/60 font-body">
              <p>Monday – Thursday</p>
              <p className="text-primary-foreground/80">10:00 AM – 10:00 PM</p>
              <p className="pt-2">Friday – Sunday</p>
              <p className="text-primary-foreground/80">10:00 AM – 11:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/40 font-body">
            © {new Date().getFullYear()} Kampung Connective Rawit. All rights reserved.
          </p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary-foreground/40 hover:text-gold transition-colors font-body"
          >
            <MapPin size={12} />
            View on Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
