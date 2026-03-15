import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Præcision fade klipning", aspect: "aspect-[3/4]" },
  { src: gallery2, alt: "Professionel saks nærbillede", aspect: "aspect-[4/3]" },
  { src: gallery3, alt: "Luksus barbershop interiør", aspect: "aspect-[4/3]" },
  { src: gallery4, alt: "Traditionel barberkniv barbering", aspect: "aspect-[3/4]" },
  { src: gallery5, alt: "Premium grooming produkter", aspect: "aspect-[4/3]" },
  { src: gallery6, alt: "Klassisk barber pole", aspect: "aspect-[3/4]" },
];

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const GallerySection = () => {
  return (
    <section id="galleri" className="section-padding py-24 md:py-36 border-hairline">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={transition}
        className="mb-20"
      >
        <span className="text-label block mb-4">Rummet & Arbejdet</span>
        <h2 className="font-display italic text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.9] text-foreground">
          Galleri
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-[1px] bg-foreground/10">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ ...transition, delay: i * 0.08 }}
            className={`${img.aspect} overflow-hidden bg-background group`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
