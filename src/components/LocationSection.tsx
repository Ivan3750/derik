import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

const hours = [
  { day: "Mandag – Fredag", time: "09:00 – 18:00" },
  { day: "Lørdag", time: "09:00 – 15:00" },
  { day: "Søndag", time: "Lukket" },
];

const LocationSection = () => {
  return (
    <section id="kontakt" className="section-padding py-24 md:py-36 border-hairline">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={transition}
        className="mb-20"
      >
        <span className="text-label block mb-4">Find Os</span>
        <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
          Lokation
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
        {/* Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="text-label">Adresse</span>
          </div>
          <p className="text-foreground text-sm leading-relaxed">
            Amaliegade 7<br />
            8700 Horsens<br />
            Danmark
          </p>
        </motion.div>

        {/* Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Clock className="w-4 h-4 text-accent" />
            <span className="text-label">Åbningstider</span>
          </div>
          <div className="space-y-3">
            {hours.map((h) => (
              <div key={h.day} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{h.day}</span>
                <span className="text-foreground font-mono">{h.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Phone className="w-4 h-4 text-accent" />
            <span className="text-label">Kontakt</span>
          </div>
          <p className="text-foreground text-sm mb-2">+45 00 00 00 00</p>
          <p className="text-muted-foreground text-sm">info@derikfrisor.dk</p>
        </motion.div>
      </div>

      {/* Map placeholder */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ ...transition, delay: 0.4 }}
        className="mt-20 aspect-[21/9] bg-secondary border border-foreground/10 flex items-center justify-center"
      >
        <span className="text-label">Kort — Amaliegade 7, 8700 Horsens</span>
      </motion.div>
    </section>
  );
};

export default LocationSection;
