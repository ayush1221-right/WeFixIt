
import { useEffect, useState } from "react";

export default function Services() {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTechnicians = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/technicians"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load technicians");
        }

        setTechnicians(data.technicians || []);
      } catch (err) {
        setError(err.message || "Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchTechnicians();
  }, []);

  return (
    <main className="services-page">
      <section className="services-heading">
        <p>WEFIXIT PROFESSIONALS</p>
        <h1>Find Your Trusted Technician</h1>
        <span>
          Browse our technicians and find the right professional
          for your home service needs.
        </span>
      </section>

      <section className="technician-list">
        {loading && <p>Loading technicians...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && technicians.length === 0 && (
          <p>No technicians are currently available.</p>
        )}

        <div className="technician-grid">
          {technicians.map((technician) => {
            const profile = technician.technicianProfile || {};

            return (
              <article className="technician-card" key={technician._id}>
                <div className="technician-avatar">
                  {technician.fullName?.charAt(0).toUpperCase()}
                </div>

                <h2>{technician.fullName}</h2>

                <p>{technician.address?.city || "Location not provided"}</p>

                <div className="technician-rating">
                  ⭐ {profile.rating?.average || "New"} 
                  {profile.rating?.count > 0 &&
                    ` (${profile.rating.count} reviews)`}
                </div>

                <p>
                  {profile.experienceYears || 0} years experience
                </p>

                <div className="technician-skills">
                  {profile.serviceCategories?.map((category) => (
                    <span key={category}>{category}</span>
                  ))}
                </div>

                <p>
                  Skills: {profile.skills?.length
                    ? profile.skills.join(", ")
                    : "Not specified"}
                </p>

                <span className={
                  profile.isAvailable
                    ? "technician-available"
                    : "technician-unavailable"
                }>
                  {profile.isAvailable ? "Available" : "Currently unavailable"}
                </span>

                <button type="button" disabled>
                  Booking coming soon
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
