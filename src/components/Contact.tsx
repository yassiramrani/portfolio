import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import './Contact.css';

interface ContactProps {
  id: string;
}

const Contact = ({ id }: ContactProps) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:amraniyassir04@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id={id} className="contact section">
      <div className="container">
        
        <div className="contact-layout">
          <div className="contact-left animate-fade-up">
            <h2 className="contact-title">
              {t('contact.title')}<br/>
              <span className="accent">{t('contact.subtitle')}</span>
            </h2>
            <p className="contact-desc">
              {t('contact.description') || "I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!"}
            </p>
            
            <div className="contact-socials">
              <a href="mailto:amraniyassir04@gmail.com" className="social-link" aria-label="Email">
                <FiMail /> amraniyassir04@gmail.com
              </a>
              <a href="https://github.com/yassiramrani" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Github">
                <FiGithub /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/yaamrani/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <FiLinkedin /> LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-right animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <form className="minimal-form" onSubmit={handleSubmit}>
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="How can I help you?" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Your message here..." rows={4}></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message <FiSend />
              </button>
            </form>
          </div>
        </div>

      </div>
      
      <footer className="footer-bottom">
        <div className="container footer-content">
          <p>
            &copy; {new Date().getFullYear()} Yassir Amrani
          </p>
          <div className="footer-links">
            <a href="https://github.com/yassiramrani" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/yaamrani/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
