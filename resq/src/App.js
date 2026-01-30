import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Core */
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import ManageSOS from "./pages/admin/manageSOS";
import Shelter from "./pages/admin/shelter";
import AdminMap from "./pages/admin/map";

/* Citizen */
import Home from "./pages/citizen/Home";
import SOS from "./pages/citizen/SOS";
import CitizenMap from "./pages/citizen/Map";
import Shelters from "./pages/citizen/Shelters";
import History from "./pages/citizen/History";
import Profile from "./pages/citizen/Profile";
import HistoryDetails from "./pages/citizen/HistoryDetails";

/* Admin */
import AdminDashboard from "./pages/admin/Dashboard";
import VRTraining from "./pages/admin/VRTraining";

/* Rescue */
import RescueDashboard from "./pages/rescue/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Splash */}
        <Route path="/" element={<Splash />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* ================= CITIZEN ================= */}
        <Route path="/home" element={<Home />} />
        <Route path="/sos" element={<SOS />} />
        <Route path="/map" element={<CitizenMap />} />
        <Route path="/shelters" element={<Shelters />} />
        <Route path="/history" element={<History />} />
        <Route path="/history/:id" element={<HistoryDetails />} />
        <Route path="/profile" element={<Profile />} />

        {/* ================= ADMIN ================= */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/managesos" element={<ManageSOS />} />
        <Route path="/admin/shelters" element={<Shelter />} />
        <Route path="/admin/map" element={<AdminMap />} />
        <Route path="/admin/training" element={<VRTraining />} />

        {/* ================= RESCUE ================= */}
        <Route path="/rescue" element={<RescueDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
