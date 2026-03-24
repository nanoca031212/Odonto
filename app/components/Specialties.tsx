import React from 'react';
import './Specialties.css';

const specialtiesData = [
  {
    title: 'Implantes Dentários',
    description: 'Recupere a funcionalidade, a confiança e o sorriso com implantes modernos, seguros e duradouros.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M6 10l6 2 6-2M6 14l6 2 6-2M6 18l6 2 6-2" />
        <path d="M7 2h10l1 3-2 1-1-4-6 0-1 4-2-1 1-3z" />
      </svg>
    ),
  },
  {
    title: 'Odontologia Estética',
    description: 'Realce a beleza do seu sorriso com clareamento dental, facetas e lentes de contato exclusivas.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21a9 9 0 0 0 9-9c0-1.49-1.21-3-3-3l-2 1-1-2-1 2-2-1c-1.79 0-3 1.51-3 3a9 9 0 0 0 9 9z" />
        <circle cx="12" cy="12" r="1" />
        <path d="m16 7 1-1M7 16l-1 1M17 17l1 1M6 6l1 1" />
      </svg>
    ),
  },
  {
    title: 'Ortodontia e Alinhadores',
    description: 'Alinhe seus dentes com soluções modernas e eficazes, como aparelhos invisíveis e tradicionais.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="10" width="18" height="4" rx="2" />
        <path d="M7 10V8M11 10V8M15 10V8M19 10V8M7 14v2M11 14v2M15 14v2M19 14v2" />
      </svg>
    ),
  },
  {
    title: 'Periodontia',
    description: 'Cuide da base do seu sorriso com tratamentos que garantem gengivas saudáveis e livres de doenças.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-2 0-4 1.5-4 4v5c0 2 1 4 4 7 3-3 4-5 4-7V7c0-2.5-2-4-4-4z" />
        <path d="M8 12c-2 0-3 1-3 3s1 3 3 3h8c2 0 3-1 3-3s-1-3-3-3" />
      </svg>
    ),
  },
  {
    title: 'Harmonização Facial',
    description: 'Redefina sua beleza e juventude com tratamentos de rejuvenescimento, botox e preenchimentos.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
        <path d="M9 10h.01M15 10h.01" />
        <path d="M8 15s1.5 2 4 2 4-2 4-2" />
        <path d="M12 2v2M2 12h2M20 12h2M12 20v2" />
      </svg>
    ),
  },
  {
    title: 'Odontopediatria',
    description: 'Sorrisos saudáveis começam cedo. Atendimento humanizado e carinhoso para os pequenos.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
        <circle cx="9" cy="10" r="1.5" />
        <circle cx="15" cy="10" r="1.5" />
        <path d="M8 14s1.5 4 4 4 4-4 4-4" />
        <path d="M12 3c1 2 2 4 1 6l-1 2-1-2c-1-2 0-4 1-6z" />
      </svg>
    ),
  },
];

const Specialties: React.FC = () => {
  return (
    <section className="specialties">
      <div className="specialties-header">
        <h2>Especialidades para o seu sorriso</h2>
        <div className="header-underline"></div>
      </div>

      <div className="specialties-grid">
        {specialtiesData.map((item, index) => (
          <div key={index} className="specialty-card">
            <div className="icon-wrapper">
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Specialties;
