const skills = [
  { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'ReactJS', 'React Router', 'Context API'] },
  { category: 'Herramientas', items: ['Git', 'GitHub', 'Vite', 'Vercel', 'VS Code', 'npm'] },
  { category: 'IT / Redes', items: ['TCP/IP', 'Linux básico', 'Cisco NetAcad', 'Zabbix', 'SQL', 'Soporte N1/N2'] },
  { category: 'Estudiando', items: ['UTN Telecomunicaciones', 'Da Vinci Videojuegos', 'TypeScript', 'Node.js'] },
]

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>
      <div className="skills__grid">
        {skills.map(s => (
          <div key={s.category} className="skills__card">
            <h3 className="skills__category">{s.category}</h3>
            <ul className="skills__list">
              {s.items.map(item => (
                <li key={item} className="skills__item">
                  <span className="skills__dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills