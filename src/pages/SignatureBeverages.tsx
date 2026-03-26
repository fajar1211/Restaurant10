import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import restaurantNight from "@/assets/restaurant-night.jpg";

const beverages = [
  { name: "Ice Lemon Tea", desc: "Refreshing black tea with freshly squeezed lemon and natural sweetener", price: "IDR 18,000", ingredients: "Black tea, fresh lemon, cane sugar" },
  { name: "Es Jeruk Besar", desc: "Large freshly squeezed orange juice with ice, bursting with tropical citrus flavor", price: "IDR 20,000", ingredients: "Fresh oranges, natural ice, honey" },
  { name: "Es Jeruk Kecil", desc: "Classic small orange ice, a refreshing tropical delight with every sip", price: "IDR 15,000", ingredients: "Fresh oranges, cane sugar, ice" },
  { name: "Es Teh Manis", desc: "Traditional Indonesian sweet iced tea, brewed from premium Javanese tea leaves", price: "IDR 10,000", ingredients: "Premium tea leaves, cane sugar" },
  { name: "Es Lidah Buaya", desc: "Cooling aloe vera ice with subtle sweetness and natural healing properties", price: "IDR 18,000", ingredients: "Fresh aloe vera, pandan, lime" },
  { name: "Es Cappuccino", desc: "Rich and creamy iced cappuccino made with locally roasted Kalimantan coffee beans", price: "IDR 25,000", ingredients: "Kalimantan coffee, fresh milk, cocoa" },
  { name: "Es Kelapa Hijau", desc: "Fresh young green coconut ice with tender flesh and naturally sweet coconut water", price: "IDR 22,000", ingredients: "Young green coconut, palm sugar" },
  { name: "Mineral Water", desc: "Premium still water sourced from Borneo's pristine mountain springs", price: "IDR 8,000", ingredients: "Natural spring water" },
];

const SignatureBeverages = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <img src={restaurantNight} alt="Kampung Connective Rawit at night" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-label text-gold mb-4">Refresh</p>
            <h1 className="heading-display text-cream">Signature Beverages</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p className="text-center text-body text-muted-foreground max-w-2xl mx-auto mb-16">
              Our beverages are crafted with the same care as our cuisine — using fresh, local
              ingredients and traditional recipes passed down through generations.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {beverages.map((drink, i) => (
              <motion.div
                key={drink.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-500"
              >
                {/* Decorative element */}
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-gold/10 transition-colors duration-500">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold">
                    <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M3 6H21" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M12 10C12 10 8 12 8 16C8 18 10 18 12 18C14 18 16 18 16 16C16 12 12 10 12 10Z" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
                <p className="text-label text-gold text-[10px] mb-2">Beverages</p>
                <h3 className="font-display text-xl text-foreground mb-2">{drink.name}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-3">{drink.desc}</p>
                <p className="text-xs text-sage font-body mb-3">{drink.ingredients}</p>
                <p className="font-display text-lg text-gold font-semibold">{drink.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignatureBeverages;
