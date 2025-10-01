function Contact() {
  return (
    <section id="contact" className="py-5 bg-dark text-white">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Entre em Contato</h2>
        <p className="mb-4">Estamos prontos para transformar seu negócio.</p>
        <form className="mx-auto" style={{ maxWidth: "600px" }}>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Seu nome" required />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Seu e-mail" required />
          </div>
          <div className="mb-3">
            <textarea className="form-control" rows="4" placeholder="Sua mensagem"></textarea>
          </div>
          <button type="submit" className="btn btn-success">Enviar</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
