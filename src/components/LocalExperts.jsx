import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function LocalExperts() {
  return (
    <section className="local" id="about">
      <div className="container local__inner">
        <div className="local__copy">
          <p className="kicker">Good help is closer than you think.</p>
          <h2>Local experts.<br />Right around the corner.</h2>
          <p className="local__text">
            Find the right skills, not just the nearest pin. Compare verified professionals, arrival times and clear estimates before you request.
          </p>
          <Link to="/services" className="btn btn--lime btn--md">
            Find someone nearby <Icon id="i-arrow" />
          </Link>
        </div>

        <div className="map" role="img" aria-label="Map showing Aarav Shrestha 8 minutes away">
          <div className="map__card">
            <img src="/assest/Technician.jpg" alt="" width="80" height="80" className="map__avatar" />
            <div className="map__info">
              <strong>Aarav Shrestha <Icon id="i-check" /></strong>
              <span>★ 4.9 &nbsp;·&nbsp; 284 jobs &nbsp;·&nbsp; Appliance specialist</span>
            </div>
            <span className="map__eta">8 min</span>
          </div>
        </div>
      </div>
    </section>
  );
}