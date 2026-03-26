import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, Facebook, Instagram, Youtube, MapPin } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Our Story", path: "/story" },
  { name: "Menu", path: "/menu" },
  { name: "Beverages", path: "/beverages" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-lg shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-semibold text-foreground">
              Kampung <span className="text-gold italic">Connective</span> Rawit
            </span>
          </Link>

          {/* Center nav links - desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-label transition-colors duration-300 hover:text-gold ${
                  location.pathname === link.path ? "text-gold" : "text-foreground/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 text-foreground/50 hover:text-gold transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 text-foreground/50 hover:text-gold transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 text-foreground/50 hover:text-gold transition-colors">
                <Youtube size={16} />
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="p-2 text-foreground/50 hover:text-gold transition-colors">
                <MapPin size={16} />
              </a>
            </div>
            <button onClick={toggleDark} className="p-2 text-foreground/50 hover:text-gold transition-colors">
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              to="/contact"
              className="px-6 py-2.5 bg-primary text-primary-foreground text-label text-xs rounded-full hover:bg-emerald-light transition-colors duration-300"
            >
              Reserve
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-lg border-t border-border animate-fade-up">
          <div className="px-6 py-8 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-label py-2 transition-colors ${
                  location.pathname === link.path ? "text-gold" : "text-foreground/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-gold"><Facebook size={18} /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-gold"><Instagram size={18} /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-gold"><Youtube size={18} /></a>
              <button onClick={toggleDark} className="ml-auto text-foreground/50 hover:text-gold">
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            <Link
              to="/contact"
              className="mt-2 px-6 py-3 bg-primary text-primary-foreground text-label text-xs rounded-full text-center"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
