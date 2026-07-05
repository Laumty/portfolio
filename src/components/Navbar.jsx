function Navbar() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <span className="navbar__logo">RM<span>.</span></span>
      <div className="navbar__links">
        <button onClick={() => scrollTo('proyectos')}>proyectos</button>
        <button onClick={() => scrollTo('skills')}>skills</button>
        <button onClick={() => scrollTo('contacto')}>contacto</button>
      </div>
    </nav>
  )
}

export default Navbar