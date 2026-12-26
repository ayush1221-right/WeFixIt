
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      setDropdownOpen(false);
      navigate("/");
    } else {
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#top" className="logo">
          WeFixIt<span className="logo__dot"></span>
        </a>

        <nav className="nav__links" aria-label="Main">
          <a href="#top" className="is-active">Home</a>
          <a href="#services">Services</a>
          <a href="#how">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav__actions">
          {!user ? (
            <>
              <Link to="/login" className="nav__login">
                Log In
              </Link>

              <Link to="/services" className="btn btn--lime btn--nav">
                Find a Technician
              </Link>
            </>
          ) : (
            <div className="nav__account">
              <button
                type="button"
                className="nav__account-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
              >
                <span className="nav__avatar">
                  {user.fullName?.charAt(0).toUpperCase() || "U"}
                </span>
                <span>{user.fullName?.split(" ")[0] || "Account"}</span>
                <span className="nav__arrow">▾</span>
              </button>

              {dropdownOpen && (
                <>
                  <button
                    className="dropdown-backdrop"
                    aria-label="Close account menu"
                    onClick={() => setDropdownOpen(false)}
                  />

                  <div className="account-dropdown">
                    <div className="account-dropdown__user">
                      <strong>{user.fullName}</strong>
                      <small>{user.email}</small>
                    </div>

                    <Link to="/profile" onClick={() => setDropdownOpen(false)}>
                      My Profile
                    </Link>

                    <Link to="/settings" onClick={() => setDropdownOpen(false)}>
                      Settings
                    </Link>

                    <button type="button" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
