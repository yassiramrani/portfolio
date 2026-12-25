import { useTranslation } from 'react-i18next';
import './Roadmap.css';

interface RoadmapProps {
  id: string;
}

const Roadmap = ({ id }: RoadmapProps) => {
  const { t } = useTranslation();

  const roadmapItems = [
    {
      year: 'Jul 2025 - Aug 2025',
      title: t('roadmap.items.yazaki.title'),
      company: t('roadmap.items.yazaki.company'),
      description: t('roadmap.items.yazaki.description'),
    },
    {
      year: 'Jul 2024 - Aug 2024',
      title: t('roadmap.items.lear.title'),
      company: t('roadmap.items.lear.company'),
      description: t('roadmap.items.lear.description'),
    },
    {
      year: '2026',
      title: t('roadmap.items.merge.title'),
      company: t('roadmap.items.merge.company'),
      description: t('roadmap.items.merge.description'),
    },
    {
      year: 'Recent',
      title: t('roadmap.items.guidini.title'),
      company: t('roadmap.items.guidini.company'),
      description: t('roadmap.items.guidini.description'),
    },
    {
      year: 'Dec 2024',
      title: t('roadmap.items.petyplant.title'),
      company: t('roadmap.items.petyplant.company'),
      description: t('roadmap.items.petyplant.description'),
    },
    {
      year: 'Jul 2024',
      title: t('roadmap.items.happlant.title'),
      company: t('roadmap.items.happlant.company'),
      description: t('roadmap.items.happlant.description'),
    },
    {
      year: '2024',
      title: t('roadmap.items.cyber.title'),
      company: t('roadmap.items.cyber.company'),
      description: t('roadmap.items.cyber.description'),
    },
    {
      year: '2026 - Present',
      title: t('roadmap.items.president.title'),
      company: t('roadmap.items.president.company'),
      description: t('roadmap.items.president.description'),
    }
  ];

  return (
    <section id={id} className="roadmap section">
      <div className="container">
        <div className="roadmap-layout">
          <div className="roadmap-left animate-fade-up">
            <h2 className="roadmap-header-title">
              {t('roadmap.title')}<br/>
              <span className="accent">{t('roadmap.subtitle')}</span>
            </h2>
          </div>

          <div className="roadmap-right animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="roadmap-list">
              {roadmapItems.map((item, index) => (
                <div key={index} className="roadmap-row">
                  <div className="roadmap-meta">
                    <span className="roadmap-year">{item.year}</span>
                    <span className="roadmap-company">{item.company}</span>
                  </div>
                  <div className="roadmap-content">
                    <h3 className="roadmap-item-title">{item.title}</h3>
                    <p className="roadmap-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
