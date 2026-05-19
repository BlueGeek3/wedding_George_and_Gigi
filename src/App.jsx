import { useState } from "react";

import HeroEnvelope from "./components/HeroEnvelope";
import InvitationText from "./components/InvitationText";
import DayProgram from "./components/DayProgram";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";

function App() {
  const [showWebsite, setShowWebsite] = useState(false);

  return (
    <main className="wedding-background min-h-screen">
      <HeroEnvelope onFinished={() => setShowWebsite(true)} />

      {showWebsite && (
        <div className="website-content">
          <InvitationText />
          <DayProgram />
          <RSVP />
          <Footer />
        </div>
      )}
    </main>
  );
}

export default App;