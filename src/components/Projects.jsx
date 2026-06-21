const projects = [
  {
    id: 1,
    title: 'Recipe Book',
    description: 'A React app to add, view, and delete recipes with live state updates.',
    tech: ['React', 'Hooks', 'CSS'],
    image: 'https://picsum.photos/seed/recipe/600/375',
    demo: '#',
    code: '#',
  },
  {
    id: 2,
    title: 'Movie Search',
    description: 'Search and filter a movie library and view full details for each title.',
    tech: ['React', 'State', 'Filtering'],
    image: 'https://picsum.photos/seed/movie/600/375',
    demo: '#',
    code: '#',
  },
  {
    id: 3,
    title: 'Theme Switcher',
    description: 'Light/dark theme toggle built with the React Context API.',
    tech: ['React', 'Context API'],
    image: 'https://picsum.photos/seed/theme/600/375',
    demo: '#',
    code: '#',
  },
  {
    id: 4,
    title: 'Booking Form',
    description: 'A validated appointment booking form with date and time pickers.',
    tech: ['React', 'Forms', 'Validation'],
    image: 'https://picsum.photos/seed/booking/600/375',
    demo: '#',
    code: '#',
  },
]

function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Projects</p>
        <h2 className="section-title">Things I've built</h2>
        <p className="section-lead">
          A selection of projects that show how I work with React, state, and responsive UI.
        </p>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <img
                className="project-thumb"
                src={project.image}
                alt={project.title}
                loading="lazy"
                width="600"
                height="375"
              />
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.demo}>Live Demo →</a>
                  <a href={project.code}>Source →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
