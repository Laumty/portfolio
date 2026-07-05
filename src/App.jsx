import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import Skills from './components/Skills'
import Contact from './components/Contact'
import projects from './data/projects'

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="container">
        <section className="projects" id="proyectos">
          <h2 className="section-title">Proyectos</h2>
          <div className="projects__grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <Skills />
        <Contact />
      </div>

      <footer className="footer">
        <p>Rodrigo Lautaro Márquez · {new Date().getFullYear()}</p>
      </footer>
    </>
  )
}

export default App