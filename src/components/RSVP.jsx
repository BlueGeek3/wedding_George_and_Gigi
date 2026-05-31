import { useState } from "react";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScyztISrhdOTSrTEja1UF59WHXIDRpzVscp4kzkHuRxwgPeCA/formResponse";

const ENTRY_NAME = "entry.557679957";
const ENTRY_COMING = "entry.448793505";
const ENTRY_GUESTS = "entry.1584822301";

function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    coming: "yes",
    guests: "",
  });

  const [submitted, setSubmitted] = useState(
    localStorage.getItem("weddingRsvpSubmitted") === "true"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    if (submitted || isSubmitting) {
      e.preventDefault();
      setErrorMessage("Η απάντησή σας έχει ήδη καταχωρηθεί.");
      return;
    }
  
    const trimmedName = formData.name.trim();
    const trimmedGuests = formData.guests.toString().trim();
  
    if (!trimmedName) {
      e.preventDefault();
      setErrorMessage("Παρακαλώ συμπληρώστε το όνομά σας.");
      return;
    }
  
    if (formData.coming === "yes" && !trimmedGuests) {
      e.preventDefault();
      setErrorMessage("Παρακαλώ συμπληρώστε τον αριθμό ατόμων.");
      return;
    }
  
    setErrorMessage("");
    setIsSubmitting(true);
  
    localStorage.setItem("weddingRsvpSubmitted", "true");
  
    setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);
    }, 900);
  };

  const handleAnswerAgain = () => {
    localStorage.removeItem("weddingRsvpSubmitted");
    setSubmitted(false);
    setIsSubmitting(false);
    setErrorMessage("");
  };

  return (
    <>
      <style>
        {`
          .rsvp-section {
            position: relative;
            min-height: 100vh;
            padding: 80px 20px 100px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
          }

          .rsvp-heading {
            position: absolute;
            top: 6%;
            left: 50%;
            transform: translateX(-50%);
            width: 90%;
            text-align: center;
            font-family: "AC Fifindrel", Georgia, serif;
            font-size: clamp(44px, 6.5vw, 96px);
            color: #2f211b;
            font-weight: 500;
            white-space: nowrap;
            z-index: 2;
          }

          .rsvp-arrow {
            position: absolute;
            top: 12%;
            right: 25%;
            font-size: clamp(60px, 8vw, 120px);
            color: #111;
            transform: rotate(90deg);
            z-index: 2;
            line-height: 1;
          }

          .rsvp-card {
            width: min(86vw, 520px);
            background: rgba(255, 255, 255, 0.92);
            border: 7px solid #f5c5ce;
            border-radius: 12px;
            padding: 28px 28px 22px;
            transform: rotate(-8deg);
            box-shadow: 0 14px 35px rgba(0, 0, 0, 0.08);
            margin-top: 60px;
          }

          .rsvp-title {
            font-family: Arial, Helvetica, sans-serif;
            font-size: clamp(30px, 4vw, 46px);
            font-weight: 900;
            color: #000;
            margin-bottom: 26px;
            letter-spacing: -1px;
          }

          .rsvp-label {
            display: block;
            font-family: Arial, Helvetica, sans-serif;
            font-weight: 800;
            color: #111;
            font-size: clamp(14px, 1.6vw, 18px);
            margin-bottom: 8px;
          }

          .rsvp-input {
            width: 100%;
            height: 42px;
            border: 1.5px solid #9b9b9b;
            border-radius: 5px;
            padding: 8px 12px;
            font-size: 16px;
            background: #fff;
            outline: none;
            margin-bottom: 22px;
            font-family: Arial, Helvetica, sans-serif;
          }

          .rsvp-input:focus {
            border-color: #e7aeb9;
            box-shadow: 0 0 0 3px rgba(245, 197, 206, 0.35);
          }

          .rsvp-input:disabled {
            background: #f1f1f1;
            color: #777;
            cursor: not-allowed;
          }

          .rsvp-options {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 22px;
          }

          .rsvp-option {
            width: 100%;
            min-height: 42px;
            background: #dfdfdf;
            border: none;
            border-radius: 5px;
            padding: 9px 12px;
            text-align: left;
            font-family: Arial, Helvetica, sans-serif;
            font-size: clamp(15px, 1.7vw, 18px);
            color: #111;
            cursor: pointer;
            transition: 0.2s ease;
          }

          .rsvp-option:hover {
            background: #d4d4d4;
          }

          .rsvp-option.selected {
            background: #f5c5ce;
            font-weight: 700;
          }

          .rsvp-button {
            width: 100%;
            min-height: 48px;
            border: none;
            border-radius: 16px;
            background: #f5c5ce;
            color: #111;
            font-family: Arial, Helvetica, sans-serif;
            font-size: clamp(17px, 2vw, 22px);
            font-weight: 900;
            cursor: pointer;
            margin-top: 4px;
            transition: 0.2s ease;
          }

          .rsvp-button:hover {
            background: #efb1bd;
            transform: translateY(-1px);
          }
          
          .rsvp-button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
          }
          
          .rsvp-button:disabled:hover {
            background: #f5c5ce;
            transform: none;
          }
          .rsvp-error {
            margin: -6px 0 14px;
            color: #9f1f35;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 14px;
            font-weight: 700;
            text-align: center;
          }

          .rsvp-success {
            margin-top: 14px;
            color: #2f6b3f;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 14px;
            font-weight: 700;
            text-align: center;
          }

          .rsvp-answer-again-button {
            width: 100%;
            min-height: 42px;
            border: 1.5px solid #f5c5ce;
            border-radius: 14px;
            background: #fff;
            color: #111;
            font-family: Arial, Helvetica, sans-serif;
            font-size: clamp(14px, 1.7vw, 18px);
            font-weight: 800;
            cursor: pointer;
            margin-top: 12px;
            transition: 0.2s ease;
          }
          
          .rsvp-answer-again-button:hover {
            background: #fff0f3;
            transform: translateY(-1px);
          }

          .rsvp-note {
            text-align: center;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 11px;
            color: #333;
            margin-top: 10px;
          }

          .hidden-frame {
            display: none;
          }

          @media (max-width: 768px) {
            .rsvp-section {
              min-height: 90vh;
              padding: 70px 16px 80px;
            }

            .rsvp-heading {
              top: 5%;
              left: 50%;
              transform: translateX(-50%);
              width: 94%;
              text-align: center;
              font-size: clamp(38px, 11vw, 58px);
              white-space: normal;
              line-height: 1.05;
            }

            .rsvp-arrow {
              top: 9%;
              right: 6%;
              font-size: 62px;
            }

            .rsvp-card {
              width: min(86vw, 390px);
              border-width: 6px;
              padding: 22px 20px 18px;
              transform: rotate(-7deg);
              margin-top: 30px;
            }

            .rsvp-title {
              margin-bottom: 22px;
            }

            .rsvp-input {
              height: 39px;
              margin-bottom: 18px;
            }

            .rsvp-option {
              min-height: 39px;
            }
          }
        `}
      </style>

      <section id="rsvp" className="rsvp-section">
      <div id="rsvp-view-target" className="rsvp-heading">
        Απαντήστε για την παρουσία σας...
      </div>

        <div className="rsvp-arrow">↷</div>

        <iframe
          name="hidden-rsvp-frame"
          title="hidden-rsvp-frame"
          className="hidden-frame"
        />

        <form
          id="rsvp-card-target"
          className="rsvp-card"
          action={GOOGLE_FORM_ACTION}
          method="POST"
          target="hidden-rsvp-frame"
          onSubmit={handleSubmit}
        >
          <h2 className="rsvp-title">RSVP</h2>

          <label className="rsvp-label" htmlFor="name">
            Your name*
          </label>
          <input
            id="name"
            name={ENTRY_NAME}
            className="rsvp-input"
            type="text"
            value={formData.name}
            onChange={(e) =>
              handleChange({
                target: {
                  name: "name",
                  value: e.target.value,
                },
              })
            }
            required
          />

          <label className="rsvp-label">Are you coming?*</label>

          <input
            type="hidden"
            name={ENTRY_COMING}
            value={formData.coming}
          />

          <div className="rsvp-options">
            <button
              type="button"
              className={`rsvp-option ${
                formData.coming === "yes" ? "selected" : ""
              }`}
              onClick={() => {
                setFormData((prev) => ({
                  ...prev,
                  coming: "yes",
                }));
                setErrorMessage("");
              }}
            >
              Absolutely, wouldn&apos;t miss it!
            </button>

            <button
              type="button"
              className={`rsvp-option ${
                formData.coming === "no" ? "selected" : ""
              }`}
              onClick={() => {
                setFormData((prev) => ({
                  ...prev,
                  coming: "no",
                  guests: "",
                }));
                setErrorMessage("");
              }}
            >
              Can&apos;t make it this time.
            </button>
          </div>

          <label className="rsvp-label" htmlFor="guests">
            Number of Guests{formData.coming === "yes" ? "*" : ""}
          </label>
          <input
            id="guests"
            name={ENTRY_GUESTS}
            className="rsvp-input"
            type="number"
            min="0"
            value={formData.guests}
            onChange={(e) =>
              handleChange({
                target: {
                  name: "guests",
                  value: e.target.value,
                },
              })
            }
            required={formData.coming === "yes"}
            disabled={formData.coming === "no"}
            placeholder={formData.coming === "no" ? "Optional" : ""}
          />

          {errorMessage && <div className="rsvp-error">{errorMessage}</div>}

          <button
            className="rsvp-button"
            type="submit"
            disabled={submitted || isSubmitting}
          >
            {submitted
              ? "Η απάντηση καταχωρήθηκε"
              : isSubmitting
              ? "Αποστολή..."
              : "RSVP now"}
          </button>

          {submitted && (
            <>
              <div className="rsvp-success">
                Η απάντησή σας καταχωρήθηκε. Ευχαριστούμε!
              </div>

              <button
                type="button"
                className="rsvp-answer-again-button"
                onClick={handleAnswerAgain}
              >
                Αλλαγή απάντησης
              </button>
            </>
          )}

          <p className="rsvp-note">
            Your response will be safely recorded.
          </p>
        </form>
      </section>
    </>
  );
}

export default RSVP;