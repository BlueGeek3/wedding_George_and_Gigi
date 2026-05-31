import { useEffect, useRef, useState } from "react";

function PhotoUpload() {
  const CLOUD_NAME = "dczx4fo9c";
  const UPLOAD_PRESET = "wedding_guest_uploads";

  const widgetRef = useRef(null);

  const [widgetReady, setWidgetReady] = useState(false);
  const [uploadedCount, setUploadedCount] = useState(0);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    const createWidget = () => {
      if (!window.cloudinary || widgetRef.current) {
        return;
      }

      widgetRef.current = window.cloudinary.createUploadWidget(
        {
          cloudName: CLOUD_NAME,
          uploadPreset: UPLOAD_PRESET,
          resourceType: "auto",
          sources: ["local", "camera"],
          multiple: true,
          maxFiles: 50,
          showAdvancedOptions: false,
          cropping: false,
          showPoweredBy: false,
          styles: {
            palette: {
              window: "#fffaf7",
              windowBorder: "#e8c6c7",
              tabIcon: "#9f7470",
              menuIcons: "#9f7470",
              textDark: "#392820",
              textLight: "#ffffff",
              link: "#b27d79",
              action: "#dcaeb3",
              inactiveTabIcon: "#b7a6a0",
              error: "#b54848",
              inProgress: "#dcaeb3",
              complete: "#8eab84",
              sourceBg: "#fffaf7",
            },
            fonts: {
              default: null,
            },
          },
        },
        (error, result) => {
          if (error) {
            setUploadError(
              "Παρουσιάστηκε πρόβλημα κατά το ανέβασμα. Παρακαλώ δοκιμάστε ξανά."
            );
            return;
          }

          if (result && result.event === "success") {
            setUploadedCount((previousCount) => previousCount + 1);
            setUploadError("");
          }
        }
      );

      setWidgetReady(true);
    };

    if (window.cloudinary) {
      createWidget();
      return;
    }

    const existingScript = document.getElementById("cloudinary-upload-widget");

    if (existingScript) {
      existingScript.addEventListener("load", createWidget);

      return () => {
        existingScript.removeEventListener("load", createWidget);
      };
    }

    const script = document.createElement("script");
    script.id = "cloudinary-upload-widget";
    script.src = "https://upload-widget.cloudinary.com/latest/global/all.js";
    script.async = true;
    script.onload = createWidget;
    script.onerror = () => {
      setUploadError(
        "Δεν ήταν δυνατή η φόρτωση της υπηρεσίας ανεβάσματος. Παρακαλώ δοκιμάστε ξανά."
      );
    };

    document.body.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, []);

  const openUploadWidget = () => {
    setUploadError("");

    if (widgetRef.current) {
      widgetRef.current.open();
      return;
    }

    setUploadError(
      "Η υπηρεσία ανεβάσματος φορτώνει ακόμη. Παρακαλώ δοκιμάστε ξανά σε λίγα δευτερόλεπτα."
    );
  };

  return (
    <>
      <style>
        {`
          .photos-page {
            min-height: 100vh;
            min-height: 100svh;
            width: 100%;
            background-color: #f8f4ec;
            background-image: url("/background.png");
            background-repeat: repeat-y;
            background-position: top center;
            background-size: 100% auto;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 42px 20px;
            box-sizing: border-box;
            overflow: hidden;
          }

          .photos-card {
            position: relative;
            width: min(90vw, 650px);
            min-height: min(84vh, 790px);
            padding: 58px 48px 48px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            background: rgba(255, 252, 248, 0.50);
            border: 1px solid rgba(205, 169, 163, 0.55);
            border-radius: 34px;
            box-shadow: 0 18px 46px rgba(61, 40, 31, 0.06);
          }

          .photos-card::before {
            content: "";
            position: absolute;
            inset: 11px;
            border: 1px solid rgba(218, 182, 177, 0.42);
            border-radius: 25px;
            pointer-events: none;
          }

          .photos-names {
            position: relative;
            z-index: 1;
            font-family: "AC Fifindrel", Georgia, serif;
            font-size: clamp(27px, 3vw, 38px);
            line-height: 1.1;
            color: #82645c;
            margin-bottom: 17px;
          }

          .photos-title {
            position: relative;
            z-index: 1;
            font-family: "AC Fifindrel", Georgia, serif;
            color: #33241e;
            font-size: clamp(54px, 7vw, 90px);
            line-height: 1.04;
            font-weight: 500;
            margin: 0;
            text-shadow: 0 0 0.5px #33241e;
          }

          .photos-divider {
            position: relative;
            z-index: 1;
            margin: 29px 0 30px;
            display: flex;
            align-items: center;
            gap: 14px;
            color: #ca9993;
          }

          .photos-divider span:first-child,
          .photos-divider span:last-child {
            height: 1px;
            width: 65px;
            background: rgba(192, 139, 134, 0.6);
          }

          .photos-divider-heart {
            font-family: Georgia, serif;
            font-size: 23px;
            line-height: 1;
          }

          .photos-description {
            position: relative;
            z-index: 1;
            max-width: 500px;
            margin: 0 0 39px;
            font-family: "AC Fifindrel", Georgia, serif;
            color: #433129;
            font-size: clamp(25px, 3vw, 34px);
            line-height: 1.32;
          }

          .photos-upload-button {
            position: relative;
            z-index: 1;
            width: min(92%, 405px);
            min-height: 72px;
            box-sizing: border-box;
            border-radius: 999px;
            border: 1px solid rgba(190, 137, 143, 0.46);
            background: #efcbd0;
            color: #33241e;
            font-family: "AC Fifindrel", Georgia, serif;
            font-size: clamp(28px, 3vw, 36px);
            font-weight: 500;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 13px;
            box-shadow: 0 9px 20px rgba(171, 116, 124, 0.15);
            transition: transform 0.22s ease, background-color 0.22s ease,
              opacity 0.22s ease;
            cursor: pointer;
          }

          .photos-upload-button:hover:not(:disabled) {
            transform: translateY(-2px);
            background: #e7bdc4;
          }

          .photos-upload-button:active:not(:disabled) {
            transform: translateY(0);
          }

          .photos-upload-button:disabled {
            opacity: 0.64;
            cursor: wait;
          }

          .photos-camera-icon {
            width: 29px;
            height: 29px;
            flex-shrink: 0;
          }

          .photos-status {
            position: relative;
            z-index: 1;
            margin: 22px 0 0;
            width: min(95%, 440px);
            padding: 12px 15px;
            box-sizing: border-box;
            border-radius: 13px;
            font-family: Georgia, serif;
            font-size: 14px;
            line-height: 1.45;
          }

          .photos-success {
            color: #526b4c;
            background: rgba(220, 235, 214, 0.66);
            border: 1px solid rgba(127, 159, 118, 0.28);
          }

          .photos-error {
            color: #8d3b3b;
            background: rgba(246, 220, 220, 0.74);
            border: 1px solid rgba(173, 86, 86, 0.24);
          }

          .photos-note {
            position: relative;
            z-index: 1;
            margin: 27px 0 0;
            color: #766159;
            font-family: Georgia, serif;
            font-size: clamp(13px, 1.4vw, 15px);
            line-height: 1.55;
          }

          .photos-back-link {
            position: relative;
            z-index: 1;
            margin-top: 34px;
            min-width: min(90%, 355px);
            min-height: 58px;
            box-sizing: border-box;
            padding: 10px 24px;
            border-radius: 999px;
            border: 1px solid rgba(170, 126, 121, 0.38);
            background: rgba(255, 250, 246, 0.82);
            color: #62483f;
            font-family: "AC Fifindrel", Georgia, serif;
            font-size: clamp(27px, 3vw, 34px);
            font-weight: 500;
            text-decoration: none;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 11px;
            box-shadow: 0 7px 17px rgba(85, 56, 44, 0.06);
            transition: transform 0.22s ease, background-color 0.22s ease;
          }
          
          .photos-back-link:hover {
            transform: translateY(-2px);
            background: rgba(247, 232, 229, 0.92);
          }

          .photos-ornament {
            position: absolute;
            color: rgba(199, 151, 145, 0.52);
            font-family: Georgia, serif;
            font-size: 42px;
            line-height: 1;
          }

          .photos-ornament-top {
            top: 31px;
            right: 35px;
          }

          .photos-ornament-bottom {
            bottom: 27px;
            left: 35px;
            transform: rotate(180deg);
          }

          @media (max-width: 768px) {
            .photos-page {
              padding: 15px;
              background-size: auto 135vh;
            }

            .photos-card {
              width: 100%;
              min-height: calc(100svh - 30px);
              padding: 60px 24px 44px;
              border-radius: 29px;
            }

            .photos-card::before {
              inset: 9px;
              border-radius: 21px;
            }

            .photos-names {
              font-size: clamp(27px, 8vw, 36px);
              margin-bottom: 15px;
            }

            .photos-title {
              font-size: clamp(51px, 14vw, 70px);
            }

            .photos-divider {
              margin: 24px 0 26px;
            }

            .photos-divider span:first-child,
            .photos-divider span:last-child {
              width: 52px;
            }

            .photos-description {
              font-size: clamp(25px, 7vw, 31px);
              margin-bottom: 34px;
            }

            .photos-upload-button {
              min-height: 67px;
              width: 94%;
              font-size: clamp(28px, 7.2vw, 34px);
            }

            .photos-note {
              margin-top: 24px;
            }

            .photos-back-link {
              margin-top: 29px;
            }

            .photos-ornament {
              font-size: 32px;
            }

            .photos-ornament-top {
              top: 23px;
              right: 26px;
            }

            .photos-ornament-bottom {
              bottom: 20px;
              left: 26px;
            }
          }
        `}
      </style>

      <main className="photos-page">
        <section className="photos-card">
          <div className="photos-ornament photos-ornament-top">❧</div>
          <div className="photos-ornament photos-ornament-bottom">❧</div>

          <div className="photos-names">Γιώργος &amp; Γεωργία</div>

          <h1 className="photos-title">
            Μοιραστείτε
            <br />
            τις στιγμές σας
          </h1>

          <div className="photos-divider" aria-hidden="true">
            <span />
            <div className="photos-divider-heart">♡</div>
            <span />
          </div>

          <p className="photos-description">
            Κρατήστε μαζί μας τις όμορφες αναμνήσεις αυτής της ημέρας.
            <br />
            Ανεβάστε τις φωτογραφίες και τα βίντεό σας εδώ.
          </p>

          <button
            type="button"
            className="photos-upload-button"
            onClick={openUploadWidget}
            disabled={!widgetReady}
          >
            <svg
              className="photos-camera-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M4.5 8.5h3l1.6-2.4h5.8l1.6 2.4h3A1.5 1.5 0 0 1 21 10v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-8a1.5 1.5 0 0 1 1.5-1.5Z" />
              <circle cx="12" cy="13.5" r="3.5" />
            </svg>

            {widgetReady ? "Ανέβασμα αρχείων" : "Φόρτωση..."}
          </button>

          {uploadedCount > 0 && (
            <p className="photos-status photos-success">
              {uploadedCount === 1
                ? "Η φωτογραφία ή το βίντεό σας ανέβηκε με επιτυχία. Ευχαριστούμε!"
                : `Τα ${uploadedCount} αρχεία σας ανέβηκαν με επιτυχία. Ευχαριστούμε!`}
            </p>
          )}

          {uploadError && (
            <p className="photos-status photos-error">{uploadError}</p>
          )}

          <p className="photos-note">
            Δεν χρειάζεται λογαριασμός.
            <br />
            Επιλέξτε φωτογραφίες ή βίντεο από το κινητό σας.
          </p>

          <a href="/" className="photos-back-link">
          <span aria-hidden="true">←</span>
            Επιστροφή στην πρόσκληση
          </a>
        </section>
      </main>
    </>
  );
}

export default PhotoUpload;