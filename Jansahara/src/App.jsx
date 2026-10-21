import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SOSModal from "./components/SOSModal";

import Home from "./pages/Home";
import Support from "./pages/Support";
import WomenSupport from "./pages/WomenSupport";
import MenSupport from "./pages/MenSupport";
import ChildrenSupport from "./pages/ChildrenSupport";
import ElderlySupport from "./pages/ElderlySupport";
import MentalWellbeing from "./pages/MentalWellbeing";
import NearbyHelp from "./pages/NearbyHelp";
import TrustedContacts from "./pages/TrustedContacts";
import EducationSupport from "./pages/EducationSupport";
import ReportIncident from "./pages/ReportIncident";

import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [showSOS, setShowSOS] = useState(false);

  // Load trusted contacts saved on this device
  const [contacts, setContacts] = useState(() => {
    try {
      const savedContacts = localStorage.getItem("jansahara-contacts");
      return savedContacts ? JSON.parse(savedContacts) : [];
    } catch {
      return [];
    }
  });

  // Navigate between pages
  const navigate = (destination) => {
    setPage(destination);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Automatically save trusted contacts
  useEffect(() => {
    try {
      localStorage.setItem(
        "jansahara-contacts",
        JSON.stringify(contacts)
      );
    } catch (error) {
      console.error("Unable to save trusted contacts:", error);
    }
  }, [contacts]);

  // Add a trusted contact
  const addContact = (contact) => {
    setContacts((previous) => [
      ...previous,
      {
        ...contact,
        id: crypto.randomUUID(),
      },
    ]);
  };

  // Delete a trusted contact
  const deleteContact = (id) => {
    setContacts((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // All available pages
  const pages = {
    home: <Home navigate={navigate} />,

    support: <Support navigate={navigate} />,

    women: <WomenSupport navigate={navigate} />,

    men: <MenSupport navigate={navigate} />,

    children: <ChildrenSupport navigate={navigate} />,

    elderly: <ElderlySupport navigate={navigate} />,

    mental: <MentalWellbeing navigate={navigate} />,

    nearby: <NearbyHelp navigate={navigate} />,

    education: <EducationSupport navigate={navigate} />,

    contacts: (
      <TrustedContacts
        contacts={contacts}
        addContact={addContact}
        deleteContact={deleteContact}
      />
    ),

    incident: <ReportIncident />,
  };

  return (
    <div className="app-shell">
      <Navbar
        page={page}
        navigate={navigate}
        openSOS={() => setShowSOS(true)}
      />

      <main key={page} className="page-container">
        {pages[page] || pages.home}
      </main>

      <Footer navigate={navigate} />

      <SOSModal
        show={showSOS}
        close={() => setShowSOS(false)}
      />
    </div>
  );
}