// src/pages/ContactPage.jsx

import React from 'react';
import { Link } from 'react-router-dom'; // Para o link de "Voltar"
import '../index.css';

const ContactPage = () => {
  return (
    <div className="contact-page-container">
      <div className="container">
        <header className="contact-header">
            {/* Opcional: Adiciona um logo/link para voltar à home */}
            <Link to="/" className="logo">SOLUTION WAVE</Link>
        </header>

        <div className="contact-form-content">
          <h2>Entre em Contato</h2>
          <p>Tem uma pergunta ou quer trabalhar conosco? Preencha o formulário abaixo.</p>
          
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nome Completo</label>
              <input type="text" id="name" name="name" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Assunto</label>
              <input type="text" id="subject" name="subject" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Sua Mensagem</label>
              <textarea id="message" name="message" rows="6" required></textarea>
            </div>
            
            <button type="submit" className="btn-primary">Enviar Mensagem</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;