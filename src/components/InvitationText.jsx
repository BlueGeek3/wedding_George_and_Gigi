import { motion } from "framer-motion";

function InvitationText() {
  return (
    <section
    id="invitation"
    style={{
        minHeight: "55vh",
        padding: "0px 20px 80px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        textAlign: "center",
    }}
    >
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{
          width: "min(90vw, 850px)",
          color: "#3f3028",
          fontFamily: "'AC Fifindrel', Georgia, serif",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(52px, 7vw, 92px)",
            lineHeight: "1.05",
            marginBottom: "20px",
            fontWeight: "500",
            color: "#2f211b",
            textShadow: "0 0 0.5px #2f211b",
          }}
        >
          Πρόσκληση Γάμου
        </h2>

        <div
          style={{
            fontSize: "clamp(24px, 3vw, 42px)",
            lineHeight: "1.3",
            fontWeight: "500",
            color: "#2f211b",
            textShadow: "0 0 0.4px #2f211b",
          }}
        >
          <p style={{ marginBottom: "28px" }}>
            Με μεγάλη χαρά και συγκίνηση,
            <br />
            σας προσκαλούμε να γιορτάσετε μαζί μας
            <br />
            την πιο όμορφη στιγμή της ζωής μας,
            <br />
            την ημέρα του γάμου μας.
          </p>

          <p>
            Η παρουσία σας θα είναι ιδιαίτερη τιμή και χαρά για εμάς,
            <br />
            καθώς θα μοιραστούμε μαζί σας
            <br />
            στιγμές αγάπης, χαράς και ευτυχίας.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default InvitationText;