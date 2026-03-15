import { motion } from "framer-motion";

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

const steps = [
  {
    num: "01",
    title: "Konsultation",
    desc: "Vi starter altid med at lytte. Hvad er din stil? Hvad er dit hår? Vi finder den perfekte tilgang sammen.",
  },
  {
    num: "02",
    title: "Forberedelse",
    desc: "Varmt håndklæde, præcis vask og analyse af din hårtype. Grundlaget for det perfekte resultat.",
  },
  {
    num: "03",
    title: "Håndværket",
    desc: "Præcisionsklipning med saks og maskine. Hvert snit er bevidst, hvert detalje gennemtænkt.",
  },
  {
    num: "04",
    title: "Finishen",
    desc: "Styling, produktanbefaling og de sidste detaljer. Du forlader stolen med selvtillid.",
  },
];

const ExperienceSection = () => {
  return (
    <section className="section-padding py-24 md:py-36 border-hairline">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={transition}
        className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <span className="text-label block mb-4">Processen</span>
          <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
            Oplevelsen
          </h2>
        </div>
        <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
          Fire trin. Én standard. Altid den samme kvalitet.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-foreground/10">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ...transition, delay: i * 0.1 }}
            className="bg-background p-8 md:p-10 group"
          >
            <span className="font-mono text-accent text-sm block mb-6">{step.num}</span>
            <h3 className="font-display italic text-2xl md:text-3xl text-foreground mb-4 tracking-tight group-hover:text-accent transition-colors duration-500">
              {step.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-[1.8]">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
