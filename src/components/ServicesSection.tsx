import { motion } from "framer-motion";

const services = [
  { name: "Klassisk Herreklip", desc: "Præcisionsklip tilpasset din stil", price: "250 kr", num: "01" },
  { name: "Skægtrimning", desc: "Skarpe linjer, rene kanter", price: "150 kr", num: "02" },
  { name: "Hår & Skæg Kombi", desc: "Den komplette grooming-oplevelse", price: "350 kr", num: "03" },
  { name: "Varm Håndklæde Barbering", desc: "Traditionel barberkniv-finish", price: "200 kr", num: "04" },
  { name: "Styling & Føntørring", desc: "Præcisionsstyling til enhver lejlighed", price: "180 kr", num: "05" },
  { name: "Børneklip", desc: "3–12 år, tålmodig og præcis", price: "150 kr", num: "06" },
];

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

const ServicesSection = () => {
  return (
    <section id="ydelser" className="section-padding py-24 md:py-36 border-hairline">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={transition}
        className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <span className="text-label block mb-4">Ydelser & Priser</span>
          <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
            Håndværket
          </h2>
        </div>
        <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
          Hver behandling er udført med præcision og omtanke for det perfekte resultat.
        </p>
      </motion.div>

      <div>
        {services.map((service, i) => (
          <motion.div
            key={service.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ...transition, delay: i * 0.06 }}
            className="group flex items-baseline gap-6 py-8 border-hairline cursor-default"
          >
            <span className="text-label shrink-0 w-6 text-accent font-mono">{service.num}</span>
            <div className="flex-1 min-w-0 flex items-baseline justify-between">
              <div>
                <h3 className="text-lg md:text-2xl font-light text-foreground group-hover:italic group-hover:text-accent transition-all duration-500">
                  {service.name}
                </h3>
                <p className="text-label mt-1.5 max-h-0 overflow-hidden group-hover:max-h-10 transition-all duration-500">
                  {service.desc}
                </p>
              </div>
              <span className="font-mono text-accent text-sm md:text-base ml-6 shrink-0">
                {service.price}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
