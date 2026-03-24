import React from 'react';
import Image from 'next/image';
import './Clinic.css';

const Clinic: React.FC = () => {
  return (
    <section className="clinic">
      <div className="clinic-header">
        <h2>Uma clínica feita para você</h2>
        <div className="header-underline"></div>
      </div>

      <div className="clinic-container">
        {/* Left Gallery */}
        <div className="clinic-gallery">
          <div className="main-img-wrapper">
            <img 
              src="/dentista.jpg" 
              alt="Consultório Moderno" 
          
            />
          </div>
          <img 
            src="/dente.jpg" 
            alt="Tratamento" 
            className="sub-img sub-img-1"
          />
          <img 
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" 
            alt="Paciente Sorrindo" 
            className="sub-img sub-img-2"
          />
        </div>

        {/* Right Content */}
        <div className="clinic-content">
          <h3>Sorria com confiança</h3>
          
          <p>
            Há mais de 15 anos, transformamos sorrisos com dedicação e excelência. 
            Nossa equipe especializada oferece tratamentos ortodônticos e estéticos modernos, 
            planejados com atenção aos detalhes.
          </p>
          
          <p>
            Com foco no seu conforto e bem-estar, utilizamos técnicas avançadas para garantir 
            resultados que devolvam a confiança de um sorriso saudável.
          </p>

          <a href="#" className="cta-button">
            AGENDAR UMA CONSULTA
          </a>
        </div>
      </div>
    </section>
  );
};

export default Clinic;
