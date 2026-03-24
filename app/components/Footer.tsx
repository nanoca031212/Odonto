import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-logo">
            <img src="/assets/logo.png" alt="Logo" />
            <div className="footer-brand">
              <h3>Dra. Kellen Silva</h3>
              <span>ODONTOLOGIA ESTÉTICA</span>
            </div>
          </div>
          <p className="footer-desc">
            Transformando sorrisos e devolvendo a confiança através de uma 
            odontologia moderna, tecnológica e humanizada.
          </p>
        </div>

        <div className="footer-links">
          <h4>Links Rápidos</h4>
          <a href="#specialties">Especialidades</a>
          <a href="#clinic">Nossa Clínica</a>
          <a href="#testimonials">Depoimentos</a>
          <a href="#profile">Sobre a Dra.</a>
        </div>

        <div className="footer-contact">
          <h4>Contato</h4>
          <p>📍 Av. Principal, 1234 - Centro</p>
          <p>📞 (11) 98765-4321</p>
          <p>✉️ contato@drakellensilva.com.br</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Dra. Kellen Silva. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
