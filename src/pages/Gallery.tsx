import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import heroImage from "@/assets/hero-ricefield.jpg";
import interiorImage from "@/assets/gallery-interior.jpg";
import ricefieldImage from "@/assets/gallery-ricefield.jpg";
import ambianceImage from "@/assets/gallery-ambiance.jpg";
import restaurantNight from "@/assets/restaurant-night.jpg";
import restaurantExterior from "@/assets/restaurant-exterior.jpg";
import menu1 from "@/assets/menu1.jpeg";
import menu2 from "@/assets/menu2.jpeg";
import menu3 from "@/assets/menu3.jpeg";
import menu4 from "@/assets/menu4.jpeg";
import menu5 from "@/assets/menu5.jpeg";
import menu6 from "@/assets/menu6.jpeg";

const images = [
  { src: interiorImage, alt: "Restaurant interior overlooking rice fields", span: "md:col-span-2 md:row-span-2" },
  { src: menu1, alt: "Signature fried fish with rice", span: "" },
  { src: ricefieldImage, alt: "Misty morning rice paddies", span: "" },
  { src: restaurantNight, alt: "Kampung Connective Rawit at night", span: "md:col-span-2" },
  { src: menu2, alt: "Asam padeh salmon", span: "" },
  { src: ambianceImage, alt: "Dining under the stars", span: "" },
  { src: menu3, alt: "Nasi rawit special", span: "" },
  { src: restaurantExterior, alt: "Restaurant exterior with mountain view", span: "md:col-span-2" },
  { src: menu4, alt: "Nasi lemak kampung", span: "" },
  { src: menu5, alt: "Tumis pakis udang", span: "" },
  { src: menu6, alt: "Ayam goreng serai", span: "" },
  { src: heroImage, alt: "Golden hour rice paddies panorama", span: "md:col-span-2" },
];

const Gallery = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <img src={restaurantExterior} alt="Kampung Connective Rawit exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-label text-gold mb-4">Moments</p>
            <h1 className="heading-display text-cream">Gallery</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p className="text-center text-body text-muted-foreground max-w-2xl mx-auto mb-16">
              Every moment at Kampung Connective Rawit is a story — of nature, flavor, and connection.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className={`group overflow-hidden rounded-xl ${img.span} ${
                  img.span.includes("row-span-2") ? "aspect-square" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
