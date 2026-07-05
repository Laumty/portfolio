function Hero() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="hero__avatar">RM</div>
      <p className="hero__label">Front End Developer</p>
      <h1 className="hero__title">Rodrigo Márquez</h1>
      <p className="hero__desc">
        Desarrollador front end con foco en React y JavaScript. Estudiante de
        Telecomunicaciones en UTN y Desarrollo de Videojuegos en Da Vinci.
        Apasionado por construir interfaces rápidas, limpias y funcionales.
      </p>
      <div className="hero__tags">
        {['React', 'JavaScript', 'CSS', 'HTML', 'Git', 'Redes'].map(t => (
          <span key={t} className="hero__tag">{t}</span>
        ))}
      </div>
      <div className="hero__actions">
        <button className="btn btn--primary" onClick={() => scrollTo('proyectos')}>
          Ver proyectos
        </button>
        <a className="btn btn--secondary" href="https://github.com/Laumty" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </section>
  )
}

export default Hero