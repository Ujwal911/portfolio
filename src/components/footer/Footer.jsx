import React from "react";
import "./footer.css";

const Footer = () => {
  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer__container container">
        
        {/* Left: Logo / Brand */}
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            Ujwal
          </a>
        </div>

        {/* Center: Navigation Links */}
        <nav className="footer__nav">
          <a href="#about" className="footer__link">About</a>
          <a href="#skills" className="footer__link">Skills</a>
          <a href="#services" className="footer__link">Services</a>
          <a href="#contact" className="footer__link">Contact</a>
        </nav>

        {/* Right: Socials */}
        <div className="footer__socials">
          <a 
            href="https://www.facebook.com/profile.php?id=61558642330343" 
            target="_blank" 
            rel="noreferrer" 
            className="footer__social-icon" 
            aria-label="Facebook"
          >
            <i className="bx bxl-facebook"></i>
          </a>
          <a 
            href="https://www.instagram.com/ujwalbudhathokifr/" 
            target="_blank" 
            rel="noreferrer" 
            className="footer__social-icon" 
            aria-label="Instagram"
          >
            <i className="bx bxl-instagram"></i>
          </a>
          <a 
            href="https://github.com/Ujwal911" 
            target="_blank" 
            rel="noreferrer" 
            className="footer__social-icon" 
            aria-label="Github"
          >
            <i className="bx bxl-github"></i>
          </a>
        </div>

      </div>

      {/* Bottom: Copyright + Scroll Up */}
      <div className="footer__bottom container">
        <span className="footer__copy">© {new Date().getFullYear()} Ujwal.</span>
        <button onClick={scrollUp} className="footer__up" aria-label="Scroll Up">
          <i className="bx bx-up-arrow-alt"></i>
        </button>
      </div>
    </footer>
  );
};

export default Footer;