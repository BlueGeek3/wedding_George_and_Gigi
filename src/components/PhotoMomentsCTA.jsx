function PhotoMomentsCTA() {
    return (
      <>
        <style>
          {`
            .photo-cta-section {
              position: relative;
              min-height: 82vh;
              padding: 70px 20px 88px;
              box-sizing: border-box;
              display: flex;
              align-items: center;
              justify-content: center;
              text-align: center;
            }
  
            .photo-cta-card {
              position: relative;
              width: min(90vw, 700px);
              padding: 62px 46px 58px;
              box-sizing: border-box;
              background: rgba(255, 252, 248, 0.45);
              border: 1px solid rgba(205, 169, 163, 0.45);
              border-radius: 36px;
              box-shadow: 0 16px 42px rgba(66, 42, 34, 0.05);
            }
  
            .photo-cta-card::before {
              content: "";
              position: absolute;
              inset: 11px;
              border: 1px solid rgba(218, 182, 177, 0.40);
              border-radius: 27px;
              pointer-events: none;
            }
  
            .photo-cta-small-title {
              position: relative;
              z-index: 1;
              margin-bottom: 15px;
              font-family: "AC Fifindrel", Georgia, serif;
              font-size: clamp(28px, 3.2vw, 40px);
              color: #8a6a62;
            }
  
            .photo-cta-title {
              position: relative;
              z-index: 1;
              margin: 0;
              font-family: "AC Fifindrel", Georgia, serif;
              font-size: clamp(56px, 7vw, 91px);
              line-height: 1.05;
              font-weight: 500;
              color: #372720;
              text-shadow: 0 0 0.4px #372720;
            }
  
            .photo-cta-divider {
              position: relative;
              z-index: 1;
              margin: 28px auto 30px;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 14px;
              color: #c7948e;
            }
  
            .photo-cta-divider::before,
            .photo-cta-divider::after {
              content: "";
              width: 64px;
              height: 1px;
              background: rgba(192, 139, 134, 0.62);
            }
  
            .photo-cta-heart {
              font-family: Georgia, serif;
              font-size: 24px;
            }
  
            .photo-cta-text {
              position: relative;
              z-index: 1;
              max-width: 530px;
              margin: 0 auto 38px;
              font-family: "AC Fifindrel", Georgia, serif;
              font-size: clamp(27px, 3vw, 36px);
              line-height: 1.3;
              color: #49342b;
            }
  
            .photo-cta-button {
              position: relative;
              z-index: 1;
              width: min(92%, 430px);
              min-height: 73px;
              margin: 0 auto;
              padding: 12px 28px;
              box-sizing: border-box;
              border-radius: 999px;
              background: #efcbd0;
              border: 1px solid rgba(190, 137, 143, 0.45);
              color: #34251f;
              text-decoration: none;
              font-family: "AC Fifindrel", Georgia, serif;
              font-size: clamp(29px, 3.1vw, 38px);
              font-weight: 500;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 14px;
              box-shadow: 0 9px 20px rgba(171, 116, 124, 0.14);
              transition: transform 0.22s ease, background-color 0.22s ease;
            }
  
            .photo-cta-button:hover {
              transform: translateY(-2px);
              background: #e7bdc4;
            }
  
            .photo-cta-camera {
              width: 29px;
              height: 29px;
              flex-shrink: 0;
            }
  
            @media (max-width: 768px) {
              .photo-cta-section {
                min-height: 78vh;
                padding: 45px 15px 76px;
              }
  
              .photo-cta-card {
                width: 100%;
                padding: 55px 24px 50px;
                border-radius: 29px;
              }
  
              .photo-cta-card::before {
                inset: 9px;
                border-radius: 22px;
              }
  
              .photo-cta-title {
                font-size: clamp(51px, 14vw, 70px);
              }
  
              .photo-cta-text {
                font-size: clamp(25px, 7vw, 31px);
                margin-bottom: 34px;
              }
  
              .photo-cta-button {
                min-height: 67px;
                width: 95%;
                font-size: clamp(27px, 7.4vw, 34px);
              }
            }
          `}
        </style>
  
        <section id="photos-share" className="photo-cta-section">
          <div className="photo-cta-card">
            <div className="photo-cta-small-title">
              Οι στιγμές μας, μέσα από εσάς
            </div>
  
            <h2 className="photo-cta-title">
              Φωτογραφίες
              <br />
              &amp; Βίντεο
            </h2>
  
            <div className="photo-cta-divider" aria-hidden="true">
              <span className="photo-cta-heart">♡</span>
            </div>
  
            <p className="photo-cta-text">
              Μοιραστείτε μαζί μας τις όμορφες στιγμές που κρατήσατε από την
              ημέρα του γάμου μας.
            </p>
  
            <a href="/photos" className="photo-cta-button">
              <svg
                className="photo-cta-camera"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M4.5 8.5h3l1.6-2.4h5.8l1.6 2.4h3A1.5 1.5 0 0 1 21 10v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-8a1.5 1.5 0 0 1 1.5-1.5Z" />
                <circle cx="12" cy="13.5" r="3.5" />
              </svg>
  
              Μοιραστείτε στιγμές
            </a>
          </div>
        </section>
      </>
    );
  }
  
  export default PhotoMomentsCTA;