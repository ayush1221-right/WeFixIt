import { useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Hero() {
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    navigate("/services");
  };

  return (
    <section className="hero">
      <div className="hero__copy">
        <p className="kicker">Less hassle. More home.</p>
        <h1>Home Repairs.<br />Sorted.</h1>
        <p className="hero__sub">
          Find trusted local professionals for repairs, maintenance and the jobs you don’t have time to tackle.
        </p>

        <form className="search" onSubmit={onSubmit} role="search">
          <div className="search__row">
            <label className="search__field">
              <span className="search__label">What needs fixing?</span>
              <span className="search__input">
                <Icon id="i-search" />
                <input type="text" name="q" placeholder="Try “washing machine leaking”" />
              </span>
            </label>
            <label className="search__field">
              <span className="search__label">Your location</span>
              <span className="search__input">
                <Icon id="i-pin" />
                <input type="text" name="loc" defaultValue="Lazimpat, Kathmandu" />
              </span>
            </label>
          </div>
          <button type="submit" className="btn btn--lime btn--block">
            Find a Technician <Icon id="i-arrow" />
          </button>
        </form>

        <ul className="trust">
          <li><Icon id="i-shield" />Verified professionals</li>
          <li><Icon id="i-check" />Transparent estimates</li>
          <li><Icon id="i-check" />Convenient booking</li>
        </ul>
      </div>

      <div className="hero__media" role="img" aria-label="A WeFixIt technician repairing a washing machine">
        <div className="hero__badge">
          <div className="hero__badge-top">
            <Icon id="i-shield" />
            <strong>Good hands. Great results.</strong>
          </div>
          <span>Verified pros. Real peace of mind.</span>
        </div>
      </div>
    </section>
  );
}