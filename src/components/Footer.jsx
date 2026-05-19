import { weddingDetails } from "../data/weddingDetails";

function Footer() {
  return (
    <footer className="px-6 py-20 text-center">
      <div className="glass-card rounded-[2rem] px-8 py-12 max-w-2xl mx-auto">
        <h2 className="font-scriptWedding text-5xl md:text-7xl text-weddingBrown">
          {weddingDetails.groom} & {weddingDetails.bride}
        </h2>

        <p className="mt-6 text-lg md:text-xl text-weddingBrown/80">
          Σας περιμένουμε με πολλή αγάπη.
        </p>

        <p className="mt-6 text-weddingGold tracking-[0.25em]">
          {weddingDetails.date}
        </p>
      </div>
    </footer>
  );
}

export default Footer;