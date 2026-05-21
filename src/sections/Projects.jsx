import { projects } from '../data/projects.js'

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h1 className="section-title">Projects</h1>
      <div className="project-container">
        {projects.map(project => (
          <div key={project.title} className="project-card">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            {project.bullets && (
              <ul className="project-list">
                {project.bullets.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects