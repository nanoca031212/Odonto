"use client"


import React, { useState, useEffect } from 'react';
import './Header.css';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header-visible' : ''}`}>
      <div className="header-container">
        <div className="header-logo">
          <img src="/assets/logo.png" alt="Logo" />
          <div className="header-brand">
            <h1>Dra. Kellen Silva</h1>
            <span>ODONTOLOGIA ESTÉTICA</span>
          </div>
        </div>

        <nav className="header-nav">
          <a href="#specialties">Especialidades</a>
          <a href="#clinic">Clínica</a>
          <a href="#testimonials">Depoimentos</a>
        </nav>

        <a href="#" className="header-cta">
          AGENDAR
        </a>
      </div>
    </header>
  );
};

export default Header;
