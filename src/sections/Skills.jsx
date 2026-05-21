import { skillCategories } from '../data/skills.js'

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <h1 className="section-title">Skills</h1>
      <div className="skills-grid">
        {skillCategories.map(category => (
          <div key={category.title} className="skills-category">
            <h2>{category.title}</h2>
            <div className="skills-container">
              {category.items.map(skill => (
                <div key={skill} className="skill-box">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills