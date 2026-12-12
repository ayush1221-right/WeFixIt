import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="logo">WeFixIt<span className="logo__dot"></span></a>
        <nav className="nav__links" aria-label="Main">
          <a href="#top" className="is-active">Home</a>
          <a href="#services">Services</a>
          <a href="#how">How It Works</a>
          <a href="#about">About</a>
        </nav>
        <Link to="/login" className="nav__login">Log In</Link>
        <Link to="/services" className="btn btn--lime btn--nav">Find a Technician</Link>
      </div>
    </header>
  );
}