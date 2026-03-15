import { motion } from "framer-motion";
import gallery3 from "@/assets/gallery-3.jpg";

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const AboutSection = () => {
  return (
    <section id="om-os" className="section-padding py-24 md:py-36 border-hairline">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        {/* Left — Title */}
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={transition}
          className="md:col-span-5"
        >
          <span className="text-label block mb-4">Om Os</span>
          <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
            Standarden
          </h2>
        </motion.div>

        {/* Right — Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ ...transition, delay: 0.2 }}
          className="md:col-span-7 flex flex-col justify-end"
        >
          <p className="text-muted-foreground text-sm leading-[1.8] mb-6">
            Derik frisør er en lokal barbershop i Horsens, der tilbyder førsteklasses 
            herreklipning og grooming-ydelser til alle aldre. Vi tror på præcision, 
            håndværk og den stille selvtillid, der følger med at se sit bedste ud.
          </p>
          <p className="text-muted-foreground text-sm leading-[1.8] mb-6">
            Hvert besøg er en oplevelse — fra den første konsultation til den 
            afsluttende detalje. Vores barberer er uddannet i både klassiske teknikker 
            og moderne stilarter, så du altid forlader stolen præcis som du ønskede.
          </p>
          <p className="text-foreground text-sm leading-[1.8] font-display italic text-lg">
            Ingen hastværk. Ingen kompromiser. Kun håndværk.
          </p>
        </motion.div>
      </div>

      {/* Full-width image */}
     {/*  <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ ...transition, delay: 0.3 }}
        className="mt-20 aspect-[21/9] overflow-hidden"
      >
        <img
          src={gallery3}
          alt="Derik frisør interiør"
          className="w-full h-full object-cover grayscale contrast-110"
        />
      </motion.div> */}
    </section>
  );
};

export default AboutSection;
