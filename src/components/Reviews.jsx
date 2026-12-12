const reviews = [
  { id: 1, name: "Priya Sharma", service: "Washing machine repair", area: "Lazimpat", text: "Booked in minutes. Aarav found the leak, explained the cost and left everything spotless." },
  { id: 2, name: "Rohan Karki", service: "Electrical repair", area: "Baluwatar", text: "Finally, an electrician who shows up when they say they will. The tracking made it so easy." },
  { id: 3, name: "Nisha Thapa", service: "Plumbing", area: "Maharajgunj", text: "Clear estimate, friendly service and no surprises. This is my new go-to for home repairs." },
];

export default function Reviews() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head section__head--center">
          <div>
            <p className="eyebrow">Real homes. Real relief.</p>
            <h2>One less thing to worry about.</h2>
          </div>
          <p className="rating">4.9 / 5 &nbsp;·&nbsp; From our community</p>
        </div>

        <div className="reviews">
          {reviews.map((r) => (
            <blockquote className="review" key={r.id}>
              <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>“{r.text}”</p>
              <footer>
                <strong>{r.name}</strong>
                <span>{r.service} · {r.area}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}