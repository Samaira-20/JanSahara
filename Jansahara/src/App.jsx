
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SOSModal from "./components/SOSModal";
import Volunteers from "./pages/Volunteers";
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
import CommunityFeature from "./pages/CommunityFeature";
import ErrorBoundary from "./components/ErrorBoundary";

import "./App.css";

function AppLayout() {
  const navigate = useNavigate();
  const [showSOS, setShowSOS] = useState(false);

  const [contacts, setContacts] = useState(() => {
    try {
      const savedContacts = localStorage.getItem("jansahara-contacts");
      return savedContacts ? JSON.parse(savedContacts) : [];
    } catch {
      return [];
    }
  });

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

  const addContact = (contact) => {
    setContacts((previous) => [
      ...previous,
      { ...contact, id: crypto.randomUUID() },
    ]);
  };

  const deleteContact = (id) => {
    setContacts((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const navigation = (destination) => {
    navigate(destination === "home" ? "/" : `/${destination}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <Navbar
        page={window.location.pathname.replace("/", "") || "home"}
        navigate={navigation}
        openSOS={() => setShowSOS(true)}
      />

      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home navigate={navigation} />} />
          <Route path="/support" element={<Support navigate={navigation} />} />
          <Route path="/women" element={<WomenSupport navigate={navigation} />} />
          <Route path="/men" element={<MenSupport navigate={navigation} />} />
          <Route path="/children" element={<ChildrenSupport navigate={navigation} />} />
          <Route path="/elderly" element={<ElderlySupport navigate={navigation} />} />
          <Route path="/mental" element={<MentalWellbeing navigate={navigation} />} />
          <Route path="/nearby" element={<NearbyHelp navigate={navigation} />} />
          <Route path="/education" element={<EducationSupport navigate={navigation} />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route
            path="/contacts"
            element={
              <TrustedContacts
                contacts={contacts}
                addContact={addContact}
                deleteContact={deleteContact}
              />
            }
          />

          <Route path="/incident" element={<ReportIncident />} />
          <Route path="/donors" element={<CommunityFeature type="donors" />} />
          <Route path="/volunteers" element={<CommunityFeature type="volunteers" />} />
          <Route path="/requests" element={<CommunityFeature type="requests" />} />
          <Route path="/lost" element={<CommunityFeature type="lost" />} />

          <Route
            path="*"
            element={
              <div className="page-container">
                <h1>404 - Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
                <button onClick={() => navigation("home")}>
                  Go to Home
                </button>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer navigate={navigation} />

      <SOSModal
        show={showSOS}
        close={() => setShowSOS(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
    </ErrorBoundary>

  );
}
