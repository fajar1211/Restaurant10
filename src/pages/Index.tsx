import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import FloatingLeaves from "@/components/FloatingLeaves";
import ScrollReveal from "@/components/ScrollReveal";
import heroImage from "@/assets/hero-ricefield.jpg";
import interiorImage from "@/assets/gallery-interior.jpg";
import menu1 from "@/assets/menu1.jpeg";
import menu4 from "@/assets/menu4.jpeg";
import restaurantExterior from "@/assets/restaurant-exterior.jpg";
import restaurantNight from "@/assets/restaurant-night.jpg";

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={restaurantExterior}
            alt="Kampung Connective Rawit exterior with mountain and pond view"
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60" />
        </div>

        <FloatingLeaves />

        {/* Mist effect */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background/30 to-transparent animate-mist" />

        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-label text-gold-light tracking-[0.3em] mb-4"
          >
            Authentic Kalimantan • Premium Village Experience
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream tracking-wide"
          >
            Kampung
            <br />
            <span className="text-gold font-semibold italic">Connective</span>
            <br />
            Rawit
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-6 text-cream/80 font-body text-lg md:text-xl font-light max-w-md"
          >
            Where Village Nature Meets Perfection
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mt-12"
          >
            <a
              href="#discover"
              className="flex flex-col items-center gap-2 text-cream/60 hover:text-gold transition-colors"
            >
              <span className="text-label text-xs">Discover</span>
              <ChevronDown size={20} className="animate-float" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Welcome Section */}
      <section id="discover" className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-label text-gold mb-4">Welcome to</p>
              <h2 className="heading-section text-foreground mb-6">
                A Dining Experience Like No Other
              </h2>
              <p className="text-body text-muted-foreground">
                Nestled amidst the emerald rice paddies of Singkawang, Kampung Connective Rawit
                offers an extraordinary fusion of traditional Kalimantan flavors and modern luxury.
                Every dish tells a story of our land, our heritage, and our passion for perfection.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal delay={0.1}>
              <div className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                <img src={menu1} alt="Signature fried fish dish" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-label text-gold text-xs">Signature</p>
                  <p className="font-display text-2xl text-cream">Village Classics</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                <img src={interiorImage} alt="Restaurant interior with rice field view" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-label text-gold text-xs">Ambiance</p>
                  <p className="font-display text-2xl text-cream">Rice Field Views</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                <img src={menu4} alt="Traditional nasi lemak" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-label text-gold text-xs">Heritage</p>
                  <p className="font-display text-2xl text-cream">Authentic Flavors</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img src={restaurantExterior} alt="Kampung Connective Rawit exterior" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <ScrollReveal>
            <p className="text-label text-gold mb-4">Experience</p>
            <h2 className="heading-section text-cream mb-8">Reserve Your Table</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="px-8 py-3 border border-gold text-gold text-label text-xs rounded-full hover:bg-gold hover:text-foreground transition-all duration-300">
                View Menu
              </Link>
              <Link to="/contact" className="px-8 py-3 bg-gold text-foreground text-label text-xs rounded-full hover:bg-gold-light transition-all duration-300">
                Reserve Now
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default Index;
