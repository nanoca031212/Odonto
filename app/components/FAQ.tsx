"use client";

import React, { useState } from 'react';
import './FAQ.css';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Quais convênios a clínica atende?",
    answer: "Atendemos Bradesco, SulAmérica e diversos planos por reembolso. Entre em contato conosco para verificar a cobertura do seu plano específico."
  },
  {
    question: "Como faço para agendar uma consulta?",
    answer: "Você pode agendar diretamente pelo nosso WhatsApp clicando em qualquer botão de 'Agendar' no site ou ligando para o nosso telefone de contato."
  },
  {
    question: "A clínica realiza procedimentos de urgência?",
    answer: "Sim, oferecemos suporte para urgências odontológicas durante nosso horário de atendimento para garantir seu alívio e bem-estar o mais rápido possível."
  },
  {
    question: "Onde a clínica está localizada?",
    answer: "Estamos localizados na Av. Principal, 1234 - Centro. Nossa clínica possui fácil acesso e estacionamento próximo para sua conveniência."
  }
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <div className="faq-header">
        <h2>Perguntas Frequentes</h2>
      </div>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
          >
            <button 
              className="faq-question"
              onClick={() => toggleAccordion(index)}
            >
              {item.question}
              <span className="faq-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </span>
            </button>
            <div className="faq-answer">
              <div className="faq-answer-content">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
