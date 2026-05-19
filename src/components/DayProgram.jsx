function DayProgram() {
    const maps = [
        {
          className: "map-groom",
          url: "https://www.google.com/maps?q=place_id:ChIJbfGimQgX3hQR6kggnPn7xvo&output=embed",
          link: "https://www.google.com/maps/search/?api=1&query=Αλλάματα%20Γαμπρού&query_place_id=ChIJbfGimQgX3hQR6kggnPn7xvo",
          title: "Τοποθεσία Γαμπρού",
        },
        {
          className: "map-bride",
          url: "https://www.google.com/maps?q=place_id:ChIJ2z8G7PUn3hQRK8hFtvMXAKA&output=embed",
          link: "https://www.google.com/maps/search/?api=1&query=Αλλάματα%20Νύφης&query_place_id=ChIJ2z8G7PUn3hQRK8hFtvMXAKA",
          title: "Τοποθεσία Νύφης",
        },
        {
          className: "map-church",
          url: "https://www.google.com/maps?q=place_id:ChIJe2DGupIn3hQRB3SX2hkGi0M&output=embed",
          link: "https://www.google.com/maps/search/?api=1&query=Ιερός%20Ναός%20Αγίου%20Φανουρίου&query_place_id=ChIJe2DGupIn3hQRB3SX2hkGi0M",
          title: "Ιερός Ναός",
        },
        {
          className: "map-hotel",
          url: "https://www.google.com/maps?q=place_id:ChIJt4hknZop3hQR-YwFZQl-_Bg&output=embed",
          link: "https://www.google.com/maps/search/?api=1&query=Radisson%20Beach%20Hotel&query_place_id=ChIJt4hknZop3hQR-YwFZQl-_Bg",
          title: "Radisson Beach Hotel",
        },
      ];
  
    return (
      <>
        <style>
          {`
            .program-section {
              position: relative;
              min-height: 100vh;
              padding: 40px 0;
              overflow: hidden;
            }
  
            .program-wrapper {
              position: relative;
              width: min(92vw, 720px);
              margin: 0 auto;
            }
  
            .program-image {
              width: 100%;
              display: block;
            }
  
            .map-box {
              position: absolute;
              width: 40%;
              aspect-ratio: 1.55 / 1;
              background: rgba(255, 255, 255, 0.9);
              border: 1px solid rgba(70, 50, 40, 0.18);
              border-radius: 10px;
              overflow: hidden;
              box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
            }
  
            .map-box iframe {
              width: 100%;
              height: 100%;
              border: 0;
              display: block;
            }
  
            .map-link {
              position: absolute;
              inset: 0;
              z-index: 2;
            }
  
            .map-groom {
              right: -22%;
              top: 25%;
            }
  
            .map-bride {
              left: -24%;
              top: 46%;
            }
  
            .map-church {
              right: -23%;
              top: 67%;
            }
  
            .map-hotel {
              left: -27%;
              top: 88%;
            }
  
            @media (max-width: 768px) {
              .program-section {
                padding: 25px 0 40px;
                min-height: auto;
              }
  
              .program-wrapper {
                width: 75vw;
              }
  
              .map-box {
                width: 40%;
                border-radius: 7px;
              }
  
              .map-groom {
                right: -15%;
                top: 27%;
              }
  
              .map-bride {
                left: -15%;
                top: 49%;
              }
  
              .map-church {
                right: -15%;
                top: 69%;
              }
  
              .map-hotel {
                left: -15%;
                top: 90%;
              }
            }
          `}
        </style>
  
        <section id="program" className="program-section">
          <div className="program-wrapper">
            <img
              src="/program.png"
              alt="Πρόγραμμα της ημέρας"
              className="program-image"
            />
  
            {maps.map((map) => (
              <div key={map.title} className={`map-box ${map.className}`}>
                <iframe
                  src={map.url}
                  title={map.title}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={map.link}
                  target="_blank"
                  rel="noreferrer"
                  className="map-link"
                  aria-label={map.title}
                />
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }
  
  export default DayProgram;