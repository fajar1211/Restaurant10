import ScrollReveal from "@/components/ScrollReveal";
import restaurantExterior from "@/assets/restaurant-exterior.jpg";
import restaurantNight from "@/assets/restaurant-night.jpg";
import galleryAmbiance from "@/assets/gallery-ambiance.jpg";

const OurStory = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <img src={restaurantNight} alt="Kampung Connective Rawit exterior at night" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div>
            <p className="text-label text-gold mb-4">Our Heritage</p>
            <h1 className="heading-display text-cream">Our Story</h1>
          </div>
        </div>
      </section>

      {/* Story content */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto space-y-20">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-label text-gold mb-4">The Beginning</p>
                <h2 className="heading-section text-foreground mb-6">Born from the Rice Fields</h2>
                <p className="text-body text-muted-foreground">
                  In the heart of Singkawang, West Kalimantan, where golden rice paddies stretch
                  to the horizon and Borneo's ancient rainforests whisper with centuries of wisdom,
                  Kampung Connective Rawit was born from a simple dream — to create a dining
                  experience that honors the land and elevates tradition to art.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={restaurantNight} alt="Kampung Connective Rawit at night" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={galleryAmbiance} alt="Dining under the stars" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="order-1 md:order-2">
                <p className="text-label text-gold mb-4">Our Philosophy</p>
                <h2 className="heading-section text-foreground mb-6">Nature as Our Guide</h2>
                <p className="text-body text-muted-foreground">
                  We believe that the finest dining comes from deep respect for nature. Our ingredients
                  are sourced from local farmers, our recipes passed down through generations of
                  Kalimantan families, and every dish is prepared with the care and precision that
                  transforms a meal into a memory. The village heritage of Singkawang lives in every
                  bite, every view, every moment shared at our table.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto py-12">
              <p className="text-label text-gold mb-4">Our Promise</p>
              <h2 className="heading-section text-foreground mb-6">Perfection in Every Detail</h2>
              <p className="text-body text-muted-foreground">
                From the hand-carved wooden pavilions overlooking endless paddies to the
                meticulously crafted spice blends that define our cuisine, Kampung Connective
                Rawit is where tradition meets innovation, where the rawit chili meets refinement,
                and where every guest becomes part of our village family.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default OurStory;
