function ProjectCard({ project }) {
  return (
    <div className="project-card" style={{ '--card-color': project.color }}>
      <div className="project-card__emoji">{project.emoji}</div>
      <div className="project-card__tags">
        {project.tags.map(t => (
          <span key={t} className="project-card__tag">{t}</span>
        ))}
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>
      <div className="project-card__links">
        <a href={project.demo} target="_blank" rel="noreferrer" className="project-card__btn project-card__btn--demo">
          Demo en vivo
        </a>
        <a href={project.github} target="_blank" rel="noreferrer" className="project-card__btn project-card__btn--github">
          GitHub
        </a>
      </div>
    </div>
  )
}

export default ProjectCard