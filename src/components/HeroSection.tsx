import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-end section-padding pb-16 md:pb-24 border-hairline overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Professionelle barberværktøjer"
          className="w-full h-full object-cover grayscale contrast-125 opacity-40"
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...transition, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 flex items-center justify-between section-padding py-6 z-10"
      >
        <span className="font-display italic text-lg text-foreground tracking-tight">Frisør Derik</span>
        <div className="flex gap-6 md:gap-8">
          <a href="#ydelser" className="text-label hover:text-foreground transition-colors duration-300">Ydelser</a>
          <a href="#galleri" className="text-label hover:text-foreground transition-colors duration-300">Galleri</a>
          <a href="#booking" className="text-label hover:text-foreground transition-colors duration-300">Bestil</a>
          <a href="#kontakt" className="text-label hidden md:block hover:text-foreground transition-colors duration-300">Kontakt</a>
        </div>
      </motion.nav>

      {/* Content */}
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.2 }}
          className="mb-4"
        >
          <span className="text-label">Horsens, Danmark</span>
        </motion.div>

        <motion.h1
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ ...transition, delay: 0.3 }}
          className="font-display italic text-[16vw] md:text-[12vw] lg:text-[10vw] uppercase leading-[0.85] tracking-tighter text-foreground"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          Derik
        </motion.h1>

        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ ...transition, delay: 0.45 }}
          className="mt-2 mb-12"
        >
          <span className="font-display text-xl md:text-2xl text-muted-foreground italic tracking-tight">
            Frisør — Standarden for grooming i Horsens
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#booking"
            className="group relative h-14 px-10 border border-foreground/20 flex items-center justify-center uppercase tracking-widest text-xs text-foreground overflow-hidden transition-colors hover:text-background"
          >
            <span className="absolute inset-0 bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10">Bestil Tid</span>
          </a>
          <a
            href="#ydelser"
            className="group relative h-14 px-10 border border-foreground/10 flex items-center justify-center uppercase tracking-widest text-xs text-muted-foreground overflow-hidden transition-colors hover:text-background"
          >
            <span className="absolute inset-0 bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10">Se Ydelser</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...transition, delay: 1.2 }}
        className="absolute bottom-8 right-5 md:right-12 lg:right-20 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-label rotate-90 origin-center translate-y-4">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-8 bg-foreground/20 mt-6"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
