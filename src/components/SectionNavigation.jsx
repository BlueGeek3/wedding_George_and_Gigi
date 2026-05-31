import { useEffect, useState } from "react";

const sections = ["Πρόσκληση", "Πρόγραμμα", "RSVP"];

function SectionNavigation() {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  useEffect(() => {
    const updateActiveSection = () => {
      const program = document.getElementById("program");
      const rsvpCard = document.getElementById("rsvp-card-target");

      if (!program || !rsvpCard) return;

      const marker = window.innerHeight * 0.35;
      const programTop = program.getBoundingClientRect().top;
      const rsvpTop = rsvpCard.getBoundingClientRect().top;

      if (rsvpTop <= marker) {
        setActiveSectionIndex(2);
        return;
      }

      if (programTop <= marker) {
        setActiveSectionIndex(1);
        return;
      }

      setActiveSectionIndex(0);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const upDestination =
    activeSectionIndex === 2 ? "#program" : "#";

  const downDestination =
    activeSectionIndex === 0 ? "#program" : "#rsvp-card-target";

  const canGoUp = activeSectionIndex > 0;
  const canGoDown = activeSectionIndex < 2;

  return (
    <>
      <style>
        {`
          /*
            Native anchor navigation uses these real targets.
            RSVP keeps a small space above the actual form card.
          */
          #program {
            scroll-margin-top: 0px;
          }

          #rsvp-card-target {
            scroll-margin-top: 4vh;
          }

          .section-navigation {
            position: fixed;
            right: 11px;
            bottom: 14px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 8px;
            pointer-events: none;
          }

          .section-navigation-label {
            padding: 6px 13px;
            border-radius: 999px;
            background: rgba(255, 250, 246, 0.95);
            border: 1px solid rgba(202, 163, 157, 0.52);
            color: #63483f;
            font-family: "AC Fifindrel", Georgia, serif;
            font-size: 22px;
            white-space: nowrap;
            box-shadow: 0 6px 16px rgba(62, 41, 32, 0.08);
            pointer-events: auto;
          }

          .section-navigation-buttons {
            display: flex;
            flex-direction: column;
            gap: 8px;
            pointer-events: auto;
          }

          .section-navigation-button {
            width: 46px;
            height: 46px;
            padding: 0;
            border-radius: 50%;
            border: 1px solid rgba(190, 137, 143, 0.48);
            background: rgba(239, 203, 208, 0.96);
            color: #49342b;
            font-family: Georgia, serif;
            font-size: 23px;
            line-height: 1;
            text-decoration: none;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 8px 18px rgba(109, 68, 60, 0.13);
            transition:
              transform 0.2s ease,
              opacity 0.2s ease,
              background-color 0.2s ease;
          }

          .section-navigation-button:hover {
            transform: translateY(-2px);
            background: #e7bdc4;
          }

          .section-navigation-button.disabled {
            opacity: 0.34;
            cursor: default;
            pointer-events: none;
          }

          @media (min-width: 769px) {
            .section-navigation {
              right: 18px;
              bottom: 20px;
            }

            .section-navigation-label {
              font-size: 27px;
            }

            .section-navigation-button {
              width: 53px;
              height: 53px;
              font-size: 27px;
            }
          }
        `}
      </style>

      <nav className="section-navigation" aria-label="Πλοήγηση σε ενότητες">
        <div className="section-navigation-label">
          {sections[activeSectionIndex]}
        </div>

        <div className="section-navigation-buttons">
          <a
            href={upDestination}
            className={`section-navigation-button ${
              !canGoUp ? "disabled" : ""
            }`}
            aria-label="Προηγούμενη ενότητα"
          >
            ↑
          </a>

          <a
            href={downDestination}
            className={`section-navigation-button ${
              !canGoDown ? "disabled" : ""
            }`}
            aria-label="Επόμενη ενότητα"
          >
            ↓
          </a>
        </div>
      </nav>
    </>
  );
}

export default SectionNavigation;