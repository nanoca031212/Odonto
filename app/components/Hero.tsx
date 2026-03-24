import React from 'react';
import Image from 'next/image';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-logo-box">
            <Image 
              src="/assets/logo.png" 
              alt="Logo" 
              width={48} 
              height={48} 
              className="hero-logo"
            />
            <div className="hero-brand">
              <h2>Dra. Kellen Silva</h2>
              <span>ODONTOLOGIA ESTÉTICA</span>
            </div>
          </div>

          <h1>Seu Sorriso, Nossa Especialidade!</h1>
          
          <p>
            Transforme sua saúde bucal com tecnologia de ponta, 
            atendimento humanizado e resultados excepcionais que impressionam.
          </p>

          <a href="#" className="cta-button">
            AGENDAR UMA CONSULTA
          </a>

          <div className="social-proof">
            <div className="avatars">
              <img src="https://i.pravatar.cc/150?u=1" alt="User" className="avatar" />
              <img src="https://i.pravatar.cc/150?u=2" alt="User" className="avatar" />
              <img src="https://i.pravatar.cc/150?u=3" alt="User" className="avatar" />
              <img src="https://i.pravatar.cc/150?u=4" alt="User" className="avatar" />
              <img src="https://i.pravatar.cc/150?u=5" alt="User" className="avatar" />
              <img src="https://i.pravatar.cc/150?u=6" alt="User" className="avatar" />
            </div>
            <p>+ de 700 pessoas sorridentes</p>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual">
          <div className="visual-stripe"></div>
          
          <div className="badge badge-1">Tecnologia de Ponta</div>
          <div className="badge badge-2">Cuidados Personalizados</div>
          <div className="badge badge-3">Atendimento Humanizado</div>

          <Image 
            src="/assets/dentist.png" 
            alt="Dra. Kellen Silva" 
            width={600} 
            height={800} 
            className="dentist-img"
            priority
          />
        </div>
      </div>

      <div className="scroll-indicator">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
