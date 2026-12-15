import { useState } from "react";
import { useContacts } from "./context/ContactsContext";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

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
import ErrorBoundary from "./components/ErrorBoundary";

import "./App.css";

function AppLayout() {
  const navigate = useNavigate();
  const [showSOS, setShowSOS] = useState(false);

  const { contacts, addContact, deleteContact } = useContacts();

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

          <Route
            path="/contacts"
            element={<TrustedContacts />}
          />

          <Route path="/incident" element={<ReportIncident />} />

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