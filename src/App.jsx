
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Maintenance from "./pages/Maintenance.jsx";
import Services from "./pages/Services.jsx";
import ThemeSwitcher from "./components/ThemeSwitcher.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/services" element={<Services />} />
        <Route path="*" element={<Maintenance />} />
      </Routes>

      <ThemeSwitcher />
    </>
  );
}
