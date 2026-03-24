import React from 'react';
import './Experience.css';

const Experience: React.FC = () => {
  const doctorName = "Dra. Kellen Silva";
  const marqueeItems = Array(10).fill(doctorName);

  const stats = [
    {
      title: "15+ anos de experiência",
      desc: "Profunda expertise em reabilitação oral, estética dental e saúde bucal.",
    },
    {
      title: "Mais de 1.000 sorrisos transformados",
      desc: "Pacientes atendidos em diversas cidades, com resultados comprovados e satisfação garantida.",
    },
    {
      title: "Atendimento 100% personalizado",
      desc: "Tratamentos planejados individualmente, com foco em conforto, estética e funcionalidade.",
    },
    {
      title: "Comunicação acessível",
      desc: "Clareza, empatia e acompanhamento próximo em todas as etapas do tratamento.",
    },
  ];

  return (
    <section className="experience">
      <div className="marquee-container">
        <div className="marquee-content">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <div key={i} className="marquee-item">
              <span className="marquee-text">{name}</span>
              <div className="marquee-dot"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="experience-container">
        <div className="experience-title">
          <h2>Experiência e Resultados que Falam por Si</h2>
        </div>

        <div className="experience-grid">
          {stats.map((stat, index) => (
            <div key={index} className="experience-card">
              <div className="experience-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3>{stat.title}</h3>
              <p>{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
