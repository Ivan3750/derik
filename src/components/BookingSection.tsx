import { motion } from "framer-motion";
import { useState } from "react";

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

const serviceOptions = [
  "Klassisk Herreklip",
  "Skægtrimning",
  "Hår & Skæg Kombi",
  "Varm Håndklæde Barbering",
  "Styling & Føntørring",
  "Børneklip",
];

const BookingSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="booking" className="section-padding py-24 md:py-36 border-hairline">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-24">
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={transition}
        >
          <span className="text-label block mb-4">Reservation</span>
          <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
            Bestil Tid
          </h2>
          <p className="text-muted-foreground text-sm mt-8 leading-relaxed max-w-sm">
            Vælg din foretrukne tid og service. Vi bekræfter din booking inden for få timer.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ ...transition, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <div>
            <label className="text-label block mb-3">Fulde Navn</label>
            <input
              type="text"
              required
              className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground focus:border-accent outline-none transition-colors duration-300 text-sm"
              placeholder="Dit navn"
            />
          </div>

          <div>
            <label className="text-label block mb-3">Telefonnummer</label>
            <input
              type="tel"
              required
              className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground focus:border-accent outline-none transition-colors duration-300 text-sm"
              placeholder="+45 00 00 00 00"
            />
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="text-label block mb-3">Dato</label>
              <input
                type="date"
                required
                className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground focus:border-accent outline-none transition-colors duration-300 text-sm [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="text-label block mb-3">Tidspunkt</label>
              <input
                type="time"
                required
                className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground focus:border-accent outline-none transition-colors duration-300 text-sm [color-scheme:dark]"
              />
            </div>
          </div>

          <div>
            <label className="text-label block mb-3">Ydelse</label>
            <select
              required
              className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground focus:border-accent outline-none transition-colors duration-300 text-sm appearance-none cursor-pointer"
            >
              <option value="" className="bg-background">Vælg en ydelse</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s} className="bg-background">{s}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="group relative h-14 w-full border border-foreground/20 flex items-center justify-center uppercase tracking-widest text-xs text-foreground overflow-hidden transition-colors hover:text-background mt-4"
          >
            <span className="absolute inset-0 bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10">
              {submitted ? "Anmodning Sendt ✓" : "Bestil Nu"}
            </span>
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
