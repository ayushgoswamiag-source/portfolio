function Hero() {
  return (
    <>
      {/* Hero */}
      <header id="hero" className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">React Developer</p>
            <h1>Hi, I'm Aayush — I build <span className="accent">fast, modern</span> web apps.</h1>
            <p className="lead">
              I design and develop responsive front-end experiences with React.
              I care about clean code, smooth interactions, and shipping products that work everywhere.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">View my work</a>
              <a href="#contact" className="btn btn-ghost">Get in touch</a>
            </div>
          </div>
          <div className="avatar" aria-hidden="true">A</div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <p className="eyebrow">About Me</p>
          <h2 className="section-title">A bit about who I am</h2>
          <p className="about-text">
            I'm a front-end developer focused on the <strong>React</strong> ecosystem. I enjoy turning
            ideas into clean, accessible interfaces — from component architecture and state management
            to responsive layouts and performance tuning. I'm currently sharpening my skills through
            real projects, and I'm always exploring new tools and patterns to write better software.
          </p>
        </div>
      </section>
    </>
  )
}

export default Hero
