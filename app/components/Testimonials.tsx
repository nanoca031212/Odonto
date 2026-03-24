import React from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    name: 'Jose Silva',
    text: 'Sempre tive medo de dentista, mas a Dra. Kellen e sua equipe me deixaram super tranquila. O atendimento é humanizado de verdade e o resultado do meu clareamento ficou incrível!',
    avatar: 'https://i.pravatar.cc/150?u=ana',
    stars: 5,
  },
  {
    name: 'Ricardo Santos',
    text: 'Fiz implantes com a Dra. Kellen e foi a melhor decisão que tomei. O processo foi muito mais tranquilo do que eu imaginava e hoje meu sorriso está perfeito. Recomendo a todos!',
    avatar: 'https://i.pravatar.cc/150?u=ricardo',
    stars: 5,
  },
  {
    name: 'Mariana Costa',
    text: 'A clínica é linda, moderna e transmite muita confiança. Estou fazendo meu tratamento ortodôntico aqui e os resultados já são visíveis. Nota 10!',
    avatar: 'https://i.pravatar.cc/150?u=mariana',
    stars: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials">
      <div className="testimonials-header">
        <h2>O que nossos pacientes dizem</h2>
        <div className="header-underline"></div>
      </div>

      <div className="testimonials-grid">
        {testimonialsData.map((item, index) => (
          <div key={index} className="testimonial-card">
            <div className="quote-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46472 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56929 13 6.017 13H4.017V21H6.017Z" />
              </svg>
            </div>
            
            <p className="testimonial-text">"{item.text}"</p>
            
            <div className="testimonial-footer">
              <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
              <div className="testimonial-info">
                <h4>{item.name}</h4>
                <div className="stars">
                  {[...Array(item.stars)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
