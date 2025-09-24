import React from 'react'
import './Skills.css'

const Skills = () => {
  const skills = [
    {
      category: 'Frontend',
      icon: 'fas fa-laptop-code',
      items: [
        { name: 'React.js', level: 90, icon: 'fab fa-react' },
        { name: 'JavaScript', level: 85, icon: 'fab fa-js-square' },
        { name: 'TypeScript', level: 80, icon: 'fab fa-js-square' },
        { name: 'HTML5/CSS3', level: 95, icon: 'fab fa-html5' },
        { name: 'Tailwind CSS', level: 85, icon: 'fas fa-paint-brush' },
        { name: 'Next.js', level: 75, icon: 'fas fa-layer-group' }
      ]
    },
    {
      category: 'Backend',
      icon: 'fas fa-server',
      items: [
        { name: 'Node.js', level: 85, icon: 'fab fa-node-js' },
        { name: 'Express.js', level: 80, icon: 'fas fa-code' },
        { name: 'Python', level: 75, icon: 'fab fa-python' },
        { name: 'MongoDB', level: 80, icon: 'fas fa-database' },
        { name: 'PostgreSQL', level: 70, icon: 'fas fa-database' },
        { name: 'REST API', level: 85, icon: 'fas fa-exchange-alt' }
      ]
    },
    {
      category: 'Tools & Design',
      icon: 'fas fa-tools',
      items: [
        { name: 'Git/GitHub', level: 90, icon: 'fab fa-git-alt' },
        { name: 'Docker', level: 70, icon: 'fab fa-docker' },
        { name: 'Figma', level: 85, icon: 'fab fa-figma' },
        { name: 'Adobe Creative Suite', level: 80, icon: 'fab fa-adobe' },
        { name: 'AWS', level: 65, icon: 'fab fa-aws' },
        { name: 'VS Code', level: 95, icon: 'fas fa-code' }
      ]
    }
  ]

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Skills</h2>
          <div className="section-line"></div>
          <p className="section-subtitle">
            I focus on continuous learning and self-improvement
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <i className={skillGroup.icon}></i>
                <h3>{skillGroup.category}</h3>
              </div>
              
              <div className="skills-list">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-name">
                        <i className={skill.icon}></i>
                        <span>{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-progress">
                      <div 
                        className="skill-progress-bar"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <div className="summary-item">
            <div className="summary-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <div className="summary-content">
              <h4>Continuous Learning</h4>
              <p>Every day I focus on learning new technologies and improving my existing knowledge.</p>
            </div>
          </div>
          
          <div className="summary-item">
            <div className="summary-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="summary-content">
              <h4>Teamwork</h4>
              <p>I develop successful projects by communicating effectively in multidisciplinary teams.</p>
            </div>
          </div>
          
          <div className="summary-item">
            <div className="summary-icon">
              <i className="fas fa-rocket"></i>
            </div>
            <div className="summary-content">
              <h4>Problem Solving</h4>
              <p>I produce creative and effective solutions by analyzing complex problems.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills