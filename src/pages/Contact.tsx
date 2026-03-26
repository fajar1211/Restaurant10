import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import restaurantNight from "@/assets/restaurant-night.jpg";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <img src={restaurantNight} alt="Kampung Connective Rawit at night" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-label text-gold mb-4">Welcome</p>
            <h1 className="heading-display text-cream">Connect With Us</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Reservation Form */}
            <ScrollReveal>
              <div>
                <p className="text-label text-gold mb-4">Reservation</p>
                <h2 className="heading-section text-foreground mb-8">Reserve Your Table</h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center"
                  >
                    <p className="font-display text-2xl text-foreground mb-2">Thank You!</p>
                    <p className="text-muted-foreground font-body">We'll confirm your reservation shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <input
                        required
                        type="text"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                      />
                      <input
                        required
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <input
                        type="tel"
                        placeholder="Phone / WhatsApp"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                      />
                      <input
                        required
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
                      />
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground font-body text-sm focus:outline-none focus:border-gold transition-colors"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                          <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      placeholder="Special requests or notes..."
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-primary text-primary-foreground text-label text-sm hover:bg-emerald-light transition-colors duration-300"
                    >
                      Reserve Your Table
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-8">
                <div>
                  <p className="text-label text-gold mb-4">Find Us</p>
                  <h2 className="heading-section text-foreground mb-8">Get in Touch</h2>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <MapPin size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-body font-medium text-foreground">Address</p>
                      <p className="text-sm text-muted-foreground font-body">Jl. Raya Singkawang, Singkawang, West Kalimantan, Indonesia 79123</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Phone size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-body font-medium text-foreground">Phone & WhatsApp</p>
                      <p className="text-sm text-muted-foreground font-body">+62 812 3456 7890</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Mail size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-body font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground font-body">hello@kampungrawit.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Clock size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-body font-medium text-foreground">Opening Hours</p>
                      <p className="text-sm text-muted-foreground font-body">Mon–Thu: 10AM – 10PM</p>
                      <p className="text-sm text-muted-foreground font-body">Fri–Sun: 10AM – 11PM</p>
                    </div>
                  </div>
                </div>

                {/* Social */}
                <div className="pt-4">
                  <p className="text-label text-gold mb-4">Follow Us</p>
                  <div className="flex gap-4">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-border hover:border-gold hover:text-gold text-muted-foreground transition-all duration-300">
                      <Facebook size={20} />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-border hover:border-gold hover:text-gold text-muted-foreground transition-all duration-300">
                      <Instagram size={20} />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-border hover:border-gold hover:text-gold text-muted-foreground transition-all duration-300">
                      <Youtube size={20} />
                    </a>
                  </div>
                </div>

                {/* Map */}
                <div className="rounded-2xl overflow-hidden border border-border h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127504.6!2d108.94!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3155e3e1b2e9a8e1%3A0x3030bfbcaf770b0!2sSingkawang%2C+West+Kalimantan!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Kampung Connective Rawit Location"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
