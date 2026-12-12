import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

const services = [
  { id: 1, slug: "plumbing", name: "Plumbing", tagline: "Leaks, taps & pipes", icon: "i-plumbing" },
  { id: 2, slug: "electrical", name: "Electrical", tagline: "Wiring, lights & more", icon: "i-bolt" },
  { id: 3, slug: "appliance", name: "Appliance Repair", tagline: "Back to working order", icon: "i-washer", featured: true },
  { id: 4, slug: "carpentry", name: "Carpentry", tagline: "Built, fitted & fixed", icon: "i-hammer" },
  { id: 5, slug: "cleaning", name: "Cleaning", tagline: "A fresh start at home", icon: "i-broom" },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section__head">
          <div>
            <p className="eyebrow">Small fixes. Big relief.</p>
            <h2>Your home’s to-do list. Handled.</h2>
          </div>
          <Link to="/services" className="link">
            Browse all services <Icon id="i-up-right" />
          </Link>
        </div>

        <div className="cats">
          {services.map((s) => (
            <Link key={s.id} to={`/services/${s.slug}`} className={`cat${s.featured ? " cat--active" : ""}`}>
              <Icon id={s.icon} className="cat__icon" />
              <h3>{s.name}</h3>
              <p>{s.tagline}</p>
              <Icon id="i-arrow" className="cat__arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}