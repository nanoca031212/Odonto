import React from 'react';
import Image from 'next/image';
import './Profile.css';

const Profile: React.FC = () => {
  return (
    <section className="profile">
      <Image 
        src="/assets/logo.png" 
        alt="" 
        width={500} 
        height={500} 
        className="profile-bg-logo"
      />
      
      <div className="profile-container">
        {/* Left Content */}
        <div className="profile-content">
          <h2>Dra. Kellen Silva</h2>
          
          <p>
            Cada sorriso que cuido é único, e acredito que transformar vidas vai além da técnica.
          </p>
          
          <p>
            Com mais de 15 anos de experiência em odontologia, sou especialista em ortodontia, 
            implantodontia e tratamentos estéticos.
          </p>
          
          <p>
            Minha missão é oferecer mais do que tratamentos: é proporcionar confiança, 
            bem-estar e a alegria de um sorriso saudável e bonito.
          </p>
          
          <p>
            Aqui, cada detalhe importa, porque cada paciente merece um cuidado especial 
            e um atendimento que faça a diferença.
          </p>
          
          <p className="profile-highlight">
            Nossa equipe compartilha dessa visão e, sob minha liderança, entrega excelência 
            e dedicação para garantir o melhor cuidado ao seu sorriso.
          </p>
        </div>

        {/* Right Visual */}
        <div className="profile-visual">
          <div className="experience-badge inline-block">
            <svg viewBox="0 0 100 100">
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text>
                <textPath xlinkHref="#circlePath">
                  + DE 15 ANOS DE EXPERIÊNCIA + DE 15 ANOS DE EXPERIÊNCIA
                </textPath>
              </text>
            </svg>
          </div>

          <div className="cert-label cert-1">Graduada em Odontologia</div>
          <div className="cert-label cert-2">Pós Graduada em Ortodontia</div>
          <div className="cert-label cert-3">Pós Graduada em Implantodontia</div>

          <Image 
            src="/assets/dentist.png" 
            alt="Dra. Kellen Silva" 
            width={600} 
            height={800} 
            className="profile-img"
          />
        </div>
      </div>
    </section>
  );
};

export default Profile;
