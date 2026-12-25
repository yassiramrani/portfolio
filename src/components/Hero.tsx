import { FiArrowRight, FiGithub, FiMail } from 'react-icons/fi';
import './Hero.css';

interface HeroProps {
  id: string;
}

const Hero = ({ id }: HeroProps) => {
  return (
    <section id={id} className="hero section">
      <div className="container">
        <div className="hero-layout">
          
          <div className="hero-content">
            <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Engineering robust systems & intelligent applications.
            </h1>
            
            <div className="hero-bottom-row">
              <p className="hero-description animate-fade-up" style={{ animationDelay: '0.2s' }}>
                4th-year engineering student building scalable web architectures and AI integrations—from voice synthesis engines to resilient cloud infrastructures.
              </p>
              
              <div className="hero-actions animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <a href="#projects" className="btn btn-primary">
                  View Selected Work <FiArrowRight className="btn-icon" />
                </a>
                
                <div className="hero-links">
                  <a href="https://github.com/yassiramrani" target="_blank" rel="noopener noreferrer" className="text-link">
                    GitHub <FiGithub />
                  </a>
                  <a href="mailto:amraniyassir04@gmail.com" className="text-link">
                    Email Me <FiMail />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <img src="/me.jpeg" alt="Yassir Amrani" className="hero-image" />
            <div className="hero-image-backdrop"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
