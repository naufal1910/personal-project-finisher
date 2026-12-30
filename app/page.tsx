const steps = [
  {
    number: "01",
    title: "Name the outcome",
    description: "Decide what finished means before the work begins.",
  },
  {
    number: "02",
    title: "Choose the next task",
    description: "Keep the next useful action visible and manageable.",
  },
  {
    number: "03",
    title: "Make steady progress",
    description: "Give your attention to one meaningful thing at a time.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Personal Project Finisher home">
          <span className="wordmark-mark" aria-hidden="true">P</span>
          <span>Personal Project Finisher</span>
        </a>
        <a className="top-link" href="#how-it-works">How it works <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="scaffold-label">Illustrative scaffold · sample page</p>
          <p className="eyebrow"><span className="status-dot" /> A calmer way to make progress</p>
          <h1 id="hero-title">Big plans,<br /><span>finished</span> well.</h1>
          <p className="hero-description">
            Turn a project you care about into a clear outcome, a thoughtful next step, and steady progress you can see.
          </p>
          <a className="primary-link" href="#how-it-works">Find your next step <span aria-hidden="true">→</span></a>
          <p className="quiet-note">A little clarity goes a long way.</p>
        </div>

        <div className="preview" aria-label="Illustration of a project progress card">
          <div className="preview-top"><span>YOUR PROJECT</span><span className="preview-menu" aria-hidden="true">•••</span></div>
          <h2>Make room for the good stuff</h2>
          <p className="preview-subtitle">A project with a finish line.</p>
          <div className="progress-label"><span>Progress</span><strong>2 of 5 tasks</strong></div>
          <div className="progress-track" role="img" aria-label="Project progress: 2 of 5 tasks complete"><span /></div>
          <div className="next-task"><span className="task-check" aria-hidden="true">✓</span><div><small>NEXT UP</small><strong>Sketch the first draft</strong></div><span className="task-arrow" aria-hidden="true">↗</span></div>
          <div className="preview-footer"><span>One step at a time</span><span aria-hidden="true">✳</span></div>
          <span className="sparkle sparkle-one" aria-hidden="true">✳</span>
          <span className="sparkle sparkle-two" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="how" id="how-it-works" aria-labelledby="how-title">
        <div className="section-heading"><p className="eyebrow">A simple rhythm</p><h2 id="how-title">Make progress feel possible.</h2></div>
        <div className="steps">
          {steps.map((step) => (
            <article className="step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
      <footer><span>Personal Project Finisher</span><span>Start small. Finish proud.</span></footer>
    </main>
  );
}
