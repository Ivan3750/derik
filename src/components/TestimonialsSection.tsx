import { motion } from "framer-motion";

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

const testimonials = [
  {
    quote: "Den bedste barbershop i Horsens. Derik og hans team forstår virkelig, hvad kvalitet betyder. Jeg har aldrig fået en bedre klipning.",
    name: "Mikkel R.",
    role: "Fast Kunde",
  },
  {
    quote: "Atmosfæren er utrolig — ingen stress, ingen hastværk. Man føler sig som en VIP hver gang man sidder i stolen.",
    name: "Anders L.",
    role: "Fast Kunde",
  },
  {
    quote: "Jeg kørte 40 minutter for at komme hertil, og det er det hele værd. Præcision og professionalisme i verdensklasse.",
    name: "Thomas K.",
    role: "Fast Kunde",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding py-24 md:py-36 border-hairline">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={transition}
        className="mb-20"
      >
        <span className="text-label block mb-4">Anmeldelser</span>
        <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
          Kunderne Siger
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-foreground/10">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ...transition, delay: i * 0.1 }}
            className="bg-background p-8 md:p-10 flex flex-col justify-between"
          >
            <p className="text-foreground text-sm leading-[1.8] mb-10 font-display italic text-lg">
              "{t.quote}"
            </p>
            <div>
              <p className="text-foreground text-sm">{t.name}</p>
              <p className="text-label mt-1">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
