import { motion } from "framer-motion";
import { weddingDetails } from "../data/weddingDetails";

function Locations() {
  return (
    <section className="section-wrapper text-center">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="glass-card rounded-[2rem] px-8 py-12 md:px-16 md:py-16 w-full max-w-4xl"
      >
        <h2 className="font-scriptWedding text-5xl md:text-7xl text-weddingBrown mb-10">
          Τοποθεσίες
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {weddingDetails.program.map((item, index) => (
            <a
              key={index}
              href={item.locationUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-weddingGold px-6 py-4 text-lg text-weddingBrown hover:bg-weddingGold hover:text-white transition"
            >
              {item.title}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Locations;