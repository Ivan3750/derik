import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Præcision fade klipning" },
  { src: gallery2, alt: "Professionel saks nærbillede" },
  { src: gallery3, alt: "Luksus barbershop interiør" },
  { src: gallery4, alt: "Traditionel barberkniv barbering" },
  { src: gallery5, alt: "Premium grooming produkter" },
  { src: gallery6, alt: "Klassisk barber pole" },
];

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const GallerySection = () => {
  return (
    <section
      id="galleri"
      className="py-24 md:py-36 px-4 border-t border-border"
    >
      <div className="container max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={transition}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-primary block mb-4">
            Rummet & Arbejdet
          </span>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground">
            Galleri
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-[2px] bg-border">

          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...transition, delay: i * 0.08 }}
              className="aspect-square overflow-hidden bg-background group"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="
                  w-full
                  h-full
                  object-cover
                  grayscale
                  contrast-125
                  group-hover:grayscale-0
                  group-hover:scale-110
                  transition-all
                  duration-700
                  ease-out
                "
              />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default GallerySection;