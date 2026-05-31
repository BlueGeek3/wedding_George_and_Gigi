import { useEffect, useState } from "react";

function HeroEnvelope({ onFinished }) {
  const [wobbleSeal, setWobbleSeal] = useState(false);
  const [hideSeal, setHideSeal] = useState(false);
  const [showOpen, setShowOpen] = useState(false);
  const [hideClosed, setHideClosed] = useState(false);

  const [showInvitation, setShowInvitation] = useState(false);
  const [pullInvitation, setPullInvitation] = useState(false);

  const [showNote, setShowNote] = useState(false);
  const [pullNote, setPullNote] = useState(false);

  const [hideNoCap, setHideNoCap] = useState(false);
  const [fadeIntro, setFadeIntro] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setWobbleSeal(true);
    }, 1000);

    const timer2 = setTimeout(() => {
      setHideSeal(true);
    }, 2150);

    const timer3 = setTimeout(() => {
        setShowOpen(true);
        setHideClosed(true);
      }, 2300);

    const timer5 = setTimeout(() => {
      setShowInvitation(true);
      setShowNote(true);
    }, 3200);

    const timer6 = setTimeout(() => {
      setPullInvitation(true);
      setPullNote(true);
    }, 3600);

    const timer7 = setTimeout(() => {
      setHideNoCap(true);
    }, 3850);

    const timer8 = setTimeout(() => {
      setIntroComplete(true);
      onFinished();
    }, 6500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearTimeout(timer7);
      clearTimeout(timer8);
    };
  }, [onFinished]);

  return (
    <>
      <style>
        {`
          @keyframes sealWobble {
            0% {
              transform: translate(-50%, -50%) rotate(0deg) translateX(0%) translateY(0%) scale(1);
            }

            12% {
              transform: translate(-50%, -50%) rotate(6deg) translateX(3%) translateY(-2%) scale(1.02);
            }

            25% {
              transform: translate(-50%, -50%) rotate(-7deg) translateX(-3%) translateY(2%) scale(1.03);
            }

            37% {
              transform: translate(-50%, -50%) rotate(8deg) translateX(3%) translateY(2%) scale(1.04);
            }

            50% {
              transform: translate(-50%, -50%) rotate(-8deg) translateX(-3%) translateY(-2%) scale(1.04);
            }

            62% {
              transform: translate(-50%, -50%) rotate(6deg) translateX(2%) translateY(2%) scale(1.03);
            }

            75% {
              transform: translate(-50%, -50%) rotate(-4deg) translateX(-2%) translateY(0%) scale(1.02);
            }

            100% {
              transform: translate(-50%, -50%) rotate(0deg) translateX(0%) translateY(0%) scale(1);
            }
          }

          /*
            Invitation: goes up, then left/down.
          */
          @keyframes invitationPullOut {
            0% {
              transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
            }

            45% {
              transform: translateX(-50%) translateY(-62%) scale(1) rotate(-0.5deg);
            }

            100% {
              transform: translateX(-86%) translateY(-28%) scale(1) rotate(-3deg);
            }
          }

          /*
            Note: mirror of invitation.
            Goes up, then right/down.
          */
          @keyframes notePullOut {
            0% {
              transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
            }

            45% {
              transform: translateX(-50%) translateY(-62%) scale(1) rotate(0.5deg);
            }

            100% {
              transform: translateX(-14%) translateY(-28%) scale(1) rotate(3deg);
            }
          }

          .envelope-intro {
            background-image: url('/background.png'), url('/background.png');
            background-repeat: repeat-y, repeat-y;
            background-position: top center, top center;
            background-size: 100% auto, 100% auto;
          }

          .envelope-stage {
            bottom: 36%;
          }

          .closed-envelope-wrapper {
            bottom: 0%;
          }

          .open-envelope {
            width: 76vw;
            max-width: 700px;
            max-height: 82vh;
          }

          .open-envelope-front {
            width: 76vw;
            max-width: 700px;
            max-height: 82vh;
          }

          .invitation-card {
            width: 64vw;
            max-width: 480px;
          }

          .note-card {
            width: 44vw;
            max-width: 480px;
          }

          .invitation-card-pulled {
            animation: invitationPullOut 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }

          .note-card-pulled {
            animation: notePullOut 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }

          /*
            MOBILE
            Invitation lands down/left.
            Note mirrors it down/right.
          */
          @media (max-width: 768px) {
            .envelope-intro {
              background-size: auto 160vh, auto 160vh;
              background-position: top center, top center;
            }

            .envelope-stage {
              bottom: 42%;
            }

            @keyframes invitationPullOut {
              0% {
                transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
              }

              45% {
                transform: translateX(-50%) translateY(-52%) scale(1) rotate(-0.5deg);
              }

              100% {
                transform: translateX(-76%) translateY(113%) scale(1) rotate(-10deg);
              }
            }

            @keyframes notePullOut {
              0% {
                transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
              }

              45% {
                transform: translateX(-50%) translateY(-52%) scale(1) rotate(0.5deg);
              }

              100% {
                transform: translateX(10%) translateY(232%) scale(1) rotate(10deg);
              }
            }
          }

          /*
            PC
            Invitation goes far left.
            Note mirrors it far right.
          */
          @media (min-width: 769px) {
            .envelope-stage {
              bottom: -1%;
            }

            .closed-envelope-wrapper {
              bottom: -11.5%;
            }

            .open-envelope {
              width: 35.9vw;
              max-width: 750px;
              max-height: none;
            }

            .open-envelope-front {
              width: 35.9vw;
              max-width: 750px;
              max-height: none;
            }

            .invitation-card {
              width: 28vw;
              max-width: 560px;
            }

            .note-card {
              width: 28vw;
              max-width: 560px;
            }

            @keyframes invitationPullOut {
              0% {
                transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
              }

              45% {
                transform: translateX(-50%) translateY(-68%) scale(1) rotate(-0.5deg);
              }

              100% {
                transform: translateX(-165%) translateY(-4%) scale(1) rotate(-3deg);
              }
            }

            @keyframes notePullOut {
              0% {
                transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
              }

              45% {
                transform: translateX(-50%) translateY(-68%) scale(1) rotate(0.5deg);
              }

              100% {
                transform: translateX(65%) translateY(-8%) scale(1) rotate(3deg);
              }
            }
          }
        `}
      </style>

      <section
        id="invitation-visual-target"
        className="envelope-intro"
        style={{
          position: introComplete ? "relative" : "fixed",
          inset: introComplete ? "auto" : 0,
          zIndex: introComplete ? 1 : 9999,
          minHeight: "100vh",
          backgroundColor: "#f8f4ec",
          overflow: "hidden",
          opacity: 1,
          transition: "opacity 1s ease-in-out",
        }}
      >
        <div
          className="envelope-stage"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100vw",
            height: "82vh",
          }}
        >
          {/* OPEN ENVELOPE BACK */}
          <img
            src="/envelope-open.png"
            alt="Open envelope"
            className="open-envelope"
            style={{
              position: "absolute",
              left: "50%",
              bottom: "10%",
              zIndex: 1,
              height: "auto",
              objectFit: "contain",
              opacity: showOpen ? 1 : 0,
              transform: showOpen
                ? "translateX(-49%) scale(1)"
                : "translateX(-49%) scale(0.985)",
              transition:
                "opacity 0.35s ease-out, transform 0.7s ease-out",
            }}
          />

          {/* INVITATION CARD */}
          <img
            id="invitation-card-navigation-target"
            src="/invitation-card.png"
            alt="Invitation card"
            className={`invitation-card ${
              pullInvitation ? "invitation-card-pulled" : ""
            }`}
            style={{
              position: "absolute",
              left: "50%",
              bottom: "14%",
              zIndex: 3,
              height: "auto",
              objectFit: "contain",
              opacity: showInvitation ? 1 : 0,
              transform: "translateX(-50%) translateY(10%) scale(0.96)",
              transition: "opacity 0.8s ease-out",
              filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.12))",
            }}
          />

          {/* NOTE CARD */}
          <img
            id="note-card-navigation-target"
            src="/note.png"
            alt="Wedding note"
            className={`note-card ${pullNote ? "note-card-pulled" : ""}`}
            style={{
              position: "absolute",
              left: "50%",
              bottom: "14%",
              zIndex: 3,
              height: "auto",
              objectFit: "contain",
              opacity: showNote ? 1 : 0,
              transform: "translateX(-50%) translateY(10%) scale(0.96)",
              transition: "opacity 0.8s ease-out",
              filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.12))",
            }}
          />

          {/* OPEN ENVELOPE FRONT / NO CAP */}
          <img
            src="/envelope-open-no-cap.png"
            alt="Envelope front"
            className="open-envelope-front"
            style={{
              position: "absolute",
              left: "50%",
              bottom: "10%",
              zIndex: 4,
              height: "auto",
              objectFit: "contain",
              opacity: showOpen && !hideNoCap ? 1 : 0,
              transform: showOpen
                ? "translateX(-49%) scale(1)"
                : "translateX(-49%) scale(0.985)",
              transition:
                "opacity 0.3s ease-out, transform 0.7s ease-out",
              pointerEvents: "none",
            }}
          />

          {/* CLOSED ENVELOPE + BUTTON */}
          <div
            className="closed-envelope-wrapper"
            style={{
              position: "absolute",
              left: "50%",
              width: "96vw",
              maxWidth: "880px",
              aspectRatio: "1 / 1",
              opacity: hideClosed ? 0 : 1,
              transform: hideClosed
                ? "translateX(-50%) scale(1.02)"
                : "translateX(-50%) scale(1)",
              transition:
                "opacity 0.35s ease-in-out, transform 0.45s ease-in-out",
              zIndex: hideClosed ? 0 : 5,
            }}
          >
            <img
              src="/envelope-closed.png"
              alt="Closed envelope"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />

            <img
              src="/envelope-button.png"
              alt="Envelope seal"
              style={{
                position: "absolute",
                left: "50%",
                top: "48%",
                width: "14%",
                maxWidth: "92px",
                minWidth: "44px",
                height: "auto",
                transform: "translate(-50%, -50%)",
                animation: wobbleSeal
                  ? "sealWobble 1.2s ease-in-out 2"
                  : "none",
                opacity: hideSeal ? 0 : 1,
                transition: "opacity 0.3s ease-in-out",
                transformOrigin: "center center",
                filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.15))",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroEnvelope;