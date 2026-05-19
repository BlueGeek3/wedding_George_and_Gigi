import { motion } from "framer-motion";
import { weddingDetails } from "../data/weddingDetails";

function WeddingDetails() {
  return (
    <section className="section-wrapper">
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="w-full max-w-5xl"
      >
        <h2 className="script-title text-5xl md:text-7xl text-center text-[#4d3c31] mb-12">
          Οι Λεπτομέρειες
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="soft-card rounded-[2rem] p-8 md:p-10 text-center">
            <p className="uppercase tracking-[0.25em] text-sm text-[#9b8058] mb-5">
              {weddingDetails.ceremony.title}
            </p>

            <h3 className="elegant-title text-2xl md:text-3xl text-[#4d3c31] mb-5">
              {weddingDetails.ceremony.place}
            </h3>

            <p className="text-xl text-[#4d3c31]/80">
              Ώρα: {weddingDetails.ceremony.time}
            </p>
          </div>

          <div className="soft-card rounded-[2rem] p-8 md:p-10 text-center">
            <p className="uppercase tracking-[0.25em] text-sm text-[#9b8058] mb-5">
              {weddingDetails.reception.title}
            </p>

            <h3 className="elegant-title text-2xl md:text-3xl text-[#4d3c31] mb-5">
              {weddingDetails.reception.place}
            </h3>

            <p className="text-xl text-[#4d3c31]/80">
              Ώρα: {weddingDetails.reception.time}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default WeddingDetails;