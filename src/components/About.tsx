import { useTranslation } from 'react-i18next';
import './About.css';

interface AboutProps {
  id: string;
}

const About = ({ id }: AboutProps) => {
  const { t } = useTranslation();

  const skills = [
    {
      title: t('about.skills.frontend.title'),
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite']
    },
    {
      title: t('about.skills.backend.title'),
      tags: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL']
    },
    {
      title: t('about.skills.cloud.title'),
      tags: ['AWS', 'Docker', 'Supabase', 'Vercel']
    }
  ];

  const certifications = [
    { title: 'Using Python to Access Web Data', issuer: 'University of Michigan', date: 'May 2025' },
    { title: 'Software Design and Project Management', issuer: 'HKUST', date: 'May 2025' },
    { title: 'Introduction à la programmation orientée objet (C++)', issuer: 'EPFL', date: 'Jan 2025' },
    { title: 'Building Web Applications in PHP', issuer: 'University of Michigan', date: 'Jan 2025' },
    { title: 'Interactivity with JavaScript', issuer: 'University of Michigan', date: 'Jan 2025' },
    { title: 'EF SET English Certificate (C2 Proficient)', issuer: 'EF SET', date: 'Feb 2022' }
  ];

  return (
    <section id={id} className="about section">
      <div className="container">
        <div className="about-layout">
          
          <div className="about-left animate-fade-up">
            <h2 className="about-title">
              {t('about.title')}<br/>
              <span className="accent">{t('about.subtitle')}</span>
            </h2>
          </div>

          <div className="about-right animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="about-text">
              <p className="lead">{t('about.lead')}</p>
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>

            <div className="skills-section">
              <h3 className="section-label">Core Competencies</h3>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-row">
                    <h4 className="skill-name">{skill.title}</h4>
                    <div className="skill-tags-text">
                      {skill.tags.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="certifications-section">
              <h3 className="section-label">{t('about.certifications.title')} {t('about.certifications.subtitle')}</h3>
              <div className="cert-list">
                {certifications.map((cert, index) => (
                  <div key={index} className="cert-row">
                    <div className="cert-info">
                      <h4 className="cert-title">{cert.title}</h4>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </div>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
