import { useEffect, useState } from "react";

function MainInvitation({ startAnimation }) {
  const [showInvitation, setShowInvitation] = useState(false);
  const [pullInvitation, setPullInvitation] = useState(false);
  const [hideNoCap, setHideNoCap] = useState(false);

  useEffect(() => {
    if (!startAnimation) return;

    const timer1 = setTimeout(() => {
      setShowInvitation(true);
    }, 100);

    const timer2 = setTimeout(() => {
      setPullInvitation(true);
    }, 550);

    const timer3 = setTimeout(() => {
      setHideNoCap(true);
    }, 850);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [startAnimation]);

  return (
    <>
      <style>
        {`
          /*
            Main invitation movement:
            starts inside the envelope,
            goes up,
            then makes a smooth quarter-circle movement to the left.
          */
          @keyframes invitationMainPullOut {
            0% {
              transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
            }

            45% {
              transform: translateX(-50%) translateY(-68%) scale(1) rotate(-0.5deg);
            }

            100% {
              transform: translateX(-92%) translateY(-48%) scale(1) rotate(-3deg);
            }
          }

          .main-invitation-section {
            min-height: 100vh;
            position: relative;
            overflow: hidden;
          }

          .shared-envelope-stage {
            bottom: 36%;
          }

          .shared-open-envelope,
          .main-open-envelope-front {
            width: 76vw;
            max-width: 700px;
            max-height: 82vh;
          }

          .main-invitation-card {
            width: 72vw;
            max-width: 540px;
          }

          .main-invitation-card-pulled {
            animation: invitationMainPullOut 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }

          @media (max-width: 768px) {
            .shared-envelope-stage {
              bottom: 42%;
            }

            @keyframes invitationMainPullOut {
              0% {
                transform: translateX(-50%) translateY(10%) scale(0.96) rotate(0deg);
              }

              45% {
                transform: translateX(-50%) translateY(-55%) scale(1) rotate(-0.5deg);
              }

              100% {
                transform: translateX(-68%) translateY(-5%) scale(1) rotate(-2deg);
              }
            }
          }

          @media (min-width: 769px) {
            .shared-envelope-stage {
              bottom: -1%;
            }

            .shared-open-envelope,
            .main-open-envelope-front {
              width: 35.9vw;
              max-width: 750px;
              max-height: none;
            }

            .main-invitation-card {
              width: 28vw;
              max-width: 560px;
            }
          }
        `}
      </style>

      <section className="main-invitation-section">
        <div
          className="shared-envelope-stage"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100vw",
            height: "82vh",
          }}
        >
          {/* OPEN ENVELOPE - only one open envelope; visible from the start */}
          <img
            src="/envelope-open.png"
            alt="Open envelope"
            className="shared-open-envelope"
            style={{
              position: "absolute",
              left: "50%",
              bottom: "10%",
              zIndex: 1,
              height: "auto",
              objectFit: "contain",
              opacity: 1,
              transform: "translateX(-49%) scale(1)",
            }}
          />

          {/* INVITATION CARD */}
          <img
            src="/invitation-card.png"
            alt="Invitation card"
            className={`main-invitation-card ${
              pullInvitation ? "main-invitation-card-pulled" : ""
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

          {/* ENVELOPE FRONT / NO CAP */}
          <img
            src="/envelope-open-no-cap.png"
            alt="Envelope front"
            className="main-open-envelope-front"
            style={{
              position: "absolute",
              left: "50%",
              bottom: "10%",
              zIndex: 4,
              height: "auto",
              objectFit: "contain",
              opacity: hideNoCap ? 0 : 1,
              transform: "translateX(-49%) scale(1)",
              transition: "opacity 0.25s ease-out",
              pointerEvents: "none",
            }}
          />
        </div>
      </section>
    </>
  );
}

export default MainInvitation;