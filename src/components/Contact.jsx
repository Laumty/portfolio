function Contact() {
  return (
    <section className="contact" id="contacto">
      <h2 className="section-title">Contacto</h2>
      <p className="contact__desc">
        Estoy buscando mi primera oportunidad formal en desarrollo front end o soporte IT.
        Si tenés una propuesta o querés charlar, escribime.
      </p>
      <div className="contact__links">
        <a href="mailto:lautmarquez@gmail.com" className="contact__btn">
          ✉️ lautmarquez@gmail.com
        </a>
        <a href="https://github.com/Laumty" target="_blank" rel="noreferrer" className="contact__btn">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/lautaro-marquez-744904152/" target="_blank" rel="noreferrer" className="contact__btn">
          LinkedIn
        </a>
      </div>
    </section>
  )
}

export default Contact