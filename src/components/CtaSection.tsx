import { motion } from "framer-motion";

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const CtaSection = () => {
  return (
    <section className="section-padding py-32 md:py-44 border-hairline relative overflow-hidden">
      {/* Background accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-foreground/5" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={transition}
        className="relative z-10 text-center max-w-3xl mx-auto"
      >
        <span className="text-label block mb-6">Klar Til En Forandring?</span>

        <h2 className="font-display italic text-5xl md:text-7xl lg:text-[8vw] tracking-tighter leading-[0.85] text-foreground mb-8">
          Din Stol<br />Venter
        </h2>

        <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto mb-12">
          Book din næste tid hos Derik frisør og oplev forskellen på en klipning og et håndværk.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#booking"
            className="group relative h-14 px-12 border border-accent/40 flex items-center justify-center uppercase tracking-widest text-xs text-accent overflow-hidden transition-colors hover:text-background"
          >
            <span className="absolute inset-0 bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10">Bestil Tid Nu</span>
          </a>
          <a
            href="tel:+4500000000"
            className="group relative h-14 px-12 border border-foreground/10 flex items-center justify-center uppercase tracking-widest text-xs text-muted-foreground overflow-hidden transition-colors hover:text-background"
          >
            <span className="absolute inset-0 bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10">Ring Til Os</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CtaSection;
