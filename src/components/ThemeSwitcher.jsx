import { useState, useEffect } from "react";

const palettes = [
  { name: "Forest & Lime", brand: "#103a33", accent: "#c6f000" },
  { name: "Cozy Marigold", brand: "#5a4030", accent: "#f2b84b" },
];

// Read the saved theme (if any) from the browser
function loadTheme() {
  try {
    return JSON.parse(localStorage.getItem("wefixit-theme")) || {};
  } catch {
    return {};
  }
}

export default function ThemeSwitcher() {
  const saved = loadTheme();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(saved.dark || false);
  const [brand, setBrand] = useState(saved.brand || "#103a33");
  const [accent, setAccent] = useState(saved.accent || "#c6f000");

  // Apply the colours to the whole site and save them
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--green", brand);
    root.style.setProperty("--lime", accent);
    root.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("wefixit-theme", JSON.stringify({ dark, brand, accent }));
  }, [dark, brand, accent]);

  const setColors = (b, a) => {
    setBrand(b);
    setAccent(a);
  };

  return (
    <div className="theme">
      {open && (
        <div className="theme__panel">
          <button className="theme__btn" onClick={() => setDark(!dark)}>
            {dark ? "Switch to light mode" : "Switch to dark mode"}
          </button>

          <p className="theme__label">Pick a palette</p>
          {palettes.map((p) => (
            <button key={p.name} className="theme__btn" onClick={() => setColors(p.brand, p.accent)}>
              <span className="theme__dot" style={{ background: p.brand }} />
              <span className="theme__dot" style={{ background: p.accent }} />
              {p.name}
            </button>
          ))}

          <p className="theme__label">Or choose your own</p>
          <div className="theme__pickers">
            <label>
              Main
              <input type="color" value={brand} onChange={(e) => setColors(e.target.value, accent)} />
            </label>
            <label>
              Accent
              <input type="color" value={accent} onChange={(e) => setColors(brand, e.target.value)} />
            </label>
          </div>
        </div>
      )}
      <button className="theme__toggle" onClick={() => setOpen(!open)}>🎨 Theme</button>
    </div>
  );
}