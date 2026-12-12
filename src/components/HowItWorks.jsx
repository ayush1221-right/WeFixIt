const steps = [
  { n: "01", title: "Tell us what needs fixing", text: "A leaky washer? A flickering light? Choose a service and tell us a little about the problem." },
  { n: "02", title: "Choose a nearby professional", text: "See verified people around you, compare estimates and send a request.", mid: true },
  { n: "03", title: "Get it fixed", text: "Track their arrival, get the job done and pay securely. Then enjoy your home again." },
];

export default function HowItWorks() {
  return (
    <section className="section section--tint" id="how">
      <div className="container">
        <p className="eyebrow">How WeFixIt works</p>
        <h2>From “oh no” to all done.</h2>

        <ol className="steps">
          {steps.map((s) => (
            <li key={s.n}>
              <span className={`steps__num${s.mid ? " steps__num--mid" : ""}`}>{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}