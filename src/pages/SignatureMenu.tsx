import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import menu1 from "@/assets/menu1.jpeg";
import menu2 from "@/assets/menu2.jpeg";
import menu3 from "@/assets/menu3.jpeg";
import menu4 from "@/assets/menu4.jpeg";
import menu5 from "@/assets/menu5.jpeg";
import menu6 from "@/assets/menu6.jpeg";
import menu7 from "@/assets/menu7.jpeg";
import menu8 from "@/assets/menu8.jpeg";
import restaurantExterior from "@/assets/restaurant-exterior.jpg";

const categories = ["All", "Grilled Specialties", "Village Classics", "Steamed Delicacies", "Sides"];

const dishes = [
  { name: "Ikan Goreng Kremes", desc: "Crispy whole fried fish with golden kremes flakes, served on banana leaf with steamed rice", price: "IDR 65,000", category: "Village Classics", ingredients: "Fresh river fish, rice flour, garlic, turmeric", image: menu1 },
  { name: "Asam Padeh Salmon", desc: "Wild-caught salmon in aromatic tamarind chili broth with lime and fresh herbs", price: "IDR 85,000", category: "Steamed Delicacies", ingredients: "Salmon, tamarind, rawit chili, lime leaf", image: menu2 },
  { name: "Nasi Rawit Special", desc: "Signature brown rice with crispy crackers, slow-cooked rendang, and traditional sambal", price: "IDR 55,000", category: "Village Classics", ingredients: "Brown rice, beef rendang, kerupuk, sambal", image: menu3 },
  { name: "Nasi Lemak Kampung", desc: "Fragrant coconut rice with golden fried chicken, boiled egg, and crispy anchovies", price: "IDR 45,000", category: "Village Classics", ingredients: "Coconut rice, ayam goreng, ikan bilis, sambal", image: menu4 },
  { name: "Tumis Pakis Udang", desc: "Stir-fried Borneo fern tips with plump prawns, garlic, and bird's eye chili", price: "IDR 50,000", category: "Sides", ingredients: "Wild fern, tiger prawn, garlic, chili", image: menu5 },
  { name: "Ayam Goreng Serai", desc: "Free-range chicken marinated in lemongrass, deep-fried until golden with pandan leaves", price: "IDR 55,000", category: "Grilled Specialties", ingredients: "Kampung chicken, lemongrass, pandan, lime", image: menu6 },
  { name: "Ayam Bakar Rawit", desc: "Slow-grilled whole chicken with signature rawit chili glaze and aromatic spices", price: "IDR 75,000", category: "Grilled Specialties", ingredients: "Free-range chicken, rawit chili, galangal, coconut", image: menu7 },
  { name: "Mie Goreng Kampung", desc: "Wok-fried egg noodles with caramelized shallots, seasonal vegetables, and crispy garnish", price: "IDR 40,000", category: "Village Classics", ingredients: "Egg noodles, shallots, soy sauce, vegetables", image: menu8 },
];

const SignatureMenu = () => {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? dishes : dishes.filter((d) => d.category === active);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <img src={restaurantExterior} alt="Kampung Connective Rawit exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-label text-gold mb-4">Curated</p>
            <h1 className="heading-display text-cream">Signature Menu</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          {/* Category filter */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-6 py-2.5 rounded-full text-label text-xs transition-all duration-300 ${
                    active === cat
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-muted-foreground hover:border-gold hover:text-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Menu grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filtered.map((dish, i) => (
                <motion.div
                  key={dish.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex gap-6 p-4 rounded-2xl bg-card hover:shadow-lg transition-shadow duration-500"
                >
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col justify-center min-w-0">
                    <p className="text-label text-gold text-[10px] mb-1">{dish.category}</p>
                    <h3 className="font-display text-xl md:text-2xl text-foreground mb-1">{dish.name}</h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed mb-2 line-clamp-2">{dish.desc}</p>
                    <p className="text-xs text-sage font-body mb-2">{dish.ingredients}</p>
                    <p className="font-display text-lg text-gold font-semibold">{dish.price}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
};

export default SignatureMenu;
