function Resume() {
  return (
    <section id="resume" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Resume</p>
        <h2 className="section-title">My experience, in brief</h2>

        <div className="resume-card">
          <div>
            <h3>Front-End Developer</h3>
            <p>React · Responsive Design · Modern JavaScript</p>
          </div>
          {/* Replace href with the real path to your PDF resume, e.g. /resume.pdf */}
          <a href="/resume.pdf" download className="btn btn-primary">Download Resume</a>
        </div>

        <ul className="resume-highlights">
          <li>Built multiple React applications covering forms, routing, and the Context API.</li>
          <li>Comfortable with component-driven architecture and reusable UI patterns.</li>
          <li>Experience optimizing apps with code splitting and lazy loading.</li>
          <li>Familiar with the full build-and-deploy workflow using Vite and Git.</li>
        </ul>
      </div>
    </section>
  )
}

export default Resume
