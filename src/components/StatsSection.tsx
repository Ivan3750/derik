import { motion } from "framer-motion";

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const stats = [
  { value: "8+", label: "Års Erfaring" },
  { value: "12k", label: "Klipninger" },
  { value: "4.9", label: "Anmeldelser" },
  { value: "6", label: "Specialister" },
];

const StatsSection = () => {
  return (
    <section className="section-padding py-20 md:py-28 border-hairline bg-secondary">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...transition, delay: i * 0.1 }}
            className="text-center md:text-left"
          >
            <span className="font-display italic text-5xl md:text-6xl lg:text-7xl text-accent tracking-tighter">
              {stat.value}
            </span>
            <p className="text-label mt-3">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
