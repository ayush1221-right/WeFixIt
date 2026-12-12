import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Maintenance from "./pages/Maintenance.jsx";
import ThemeSwitcher from "./components/ThemeSwitcher.jsx";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Maintenance />} />
      </Routes>
      <ThemeSwitcher />
    </>
  );
}