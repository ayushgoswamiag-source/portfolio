const skillGroups = [
  {
    title: 'Languages',
    skills: ['JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'React Router', 'React Hook Form'],
  },
  {
    title: 'Concepts',
    skills: ['Context API', 'useReducer', 'Component Design', 'Responsive UI'],
  },
  {
    title: 'Tooling',
    skills: ['Vite', 'Git & GitHub', 'npm', 'VS Code'],
  },
]

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="eyebrow">Skills</p>
        <h2 className="section-title">What I work with</h2>
        <p className="section-lead">
          The tools and concepts I reach for when building front-end applications.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h3>{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
