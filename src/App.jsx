import { useState } from "react";

import HeroEnvelope from "./components/HeroEnvelope";
import InvitationText from "./components/InvitationText";
import DayProgram from "./components/DayProgram";
import RSVP from "./components/RSVP";
import SectionNavigation from "./components/SectionNavigation";
import PhotosFloatingButton from "./components/PhotosFloatingButton";
import PhotoUpload from "./components/PhotoUpload";

function App() {
  const [showWebsite, setShowWebsite] = useState(false);

  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isPhotosPage = currentPath === "/photos";

  if (isPhotosPage) {
    return <PhotoUpload />;
  }

  return (
    <main id="wedding-page-top" className="wedding-background min-h-screen">
      <HeroEnvelope onFinished={() => setShowWebsite(true)} />

      {showWebsite && (
        <>
          <InvitationText />
          <DayProgram />
          <RSVP />
          <PhotosFloatingButton />
          <SectionNavigation />
        </>
      )}
    </main>
  );
}

export default App;