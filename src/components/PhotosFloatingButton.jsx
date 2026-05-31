function PhotosFloatingButton() {
    return (
      <>
        <style>
          {`
            .photos-floating-link {
              position: fixed;
              left: 18px;
              bottom: 20px;
              z-index: 9999;
              display: flex;
              align-items: center;
              gap: 11px;
              min-height: 54px;
              padding: 10px 22px 10px 17px;
              border-radius: 999px;
              border: 1px solid rgba(190, 137, 143, 0.52);
              background: rgba(255, 248, 245, 0.96);
              color: #63483f;
              text-decoration: none;
              font-family: "AC Fifindrel", Georgia, serif;
              font-size: clamp(24px, 2vw, 29px);
              font-weight: 500;
              box-shadow: 0 8px 20px rgba(109, 68, 60, 0.12);
              backdrop-filter: blur(4px);
              transition:
                transform 0.22s ease,
                background-color 0.22s ease,
                box-shadow 0.22s ease;
            }
  
            .photos-floating-link:hover {
              transform: translateY(-2px);
              background: rgba(247, 226, 226, 0.98);
              box-shadow: 0 11px 23px rgba(109, 68, 60, 0.16);
            }
  
            .photos-floating-icon {
              width: 28px;
              height: 28px;
              flex-shrink: 0;
              color: #a87572;
            }
  
            .photos-floating-heart {
              color: #c48d8c;
              margin-left: 2px;
            }
  
            @media (max-width: 768px) {
              .photos-floating-link {
                left: 10px;
                bottom: 14px;
                min-height: 48px;
                max-width: calc(100vw - 77px);
                padding: 8px 13px;
                gap: 8px;
                font-size: 21px;
              }
  
              .photos-floating-icon {
                width: 24px;
                height: 24px;
              }
  
              .photos-floating-heart {
                display: none;
              }
            }
  
            @media (max-width: 390px) {
              .photos-floating-text {
                display: none;
              }
  
              .photos-floating-link {
                width: 48px;
                height: 48px;
                padding: 0;
                justify-content: center;
              }
            }
          `}
        </style>
  
        <a
          href="/photos"
          className="photos-floating-link"
          aria-label="Μοιραστείτε φωτογραφίες και βίντεο"
        >
          <svg
            className="photos-floating-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M4.5 8.5h3l1.6-2.4h5.8l1.6 2.4h3A1.5 1.5 0 0 1 21 10v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-8a1.5 1.5 0 0 1 1.5-1.5Z" />
            <circle cx="12" cy="13.5" r="3.5" />
          </svg>
  
          <span className="photos-floating-text">Μοιραστείτε στιγμές</span>
          <span className="photos-floating-heart" aria-hidden="true">
            ♡
          </span>
        </a>
      </>
    );
  }
  
  export default PhotosFloatingButton;