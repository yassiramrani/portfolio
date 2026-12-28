import { useTranslation } from 'react-i18next';
import { highlights, internships } from '../data/portfolio';

export default function Roadmap({ id }: { id: string }) {
  const { t } = useTranslation();
  return (
    <section id={id} className="section-shell experience-section" aria-labelledby="experience-title">
      <div className="layout-grid">
        <header className="section-intro">
          <h2 id="experience-title">{t('experience.title')}</h2>
          <p>{t('experience.intro')}</p>
        </header>
        <ol className="experience-ledger">
          {internships.map((key) => (
            <li key={key}>
              <span className="period">{t(`experience.items.${key}.period`)}</span>
              <div className="position">
                <h3>{t(`experience.items.${key}.organization`)}</h3>
                <p>{t(`experience.items.${key}.title`)}</p>
              </div>
              <p className="record-description">{t(`experience.items.${key}.description`)}</p>
            </li>
          ))}
        </ol>
        <div className="highlights">
          {Object.entries(highlights).map(([group, keys]) => (
            <section key={group} aria-labelledby={group}>
              <h3 id={group}>{t(`experience.${group}`)}</h3>
              <ul>
                {keys.map((key) => (
                  <li key={key}>
                    <strong>{t(`experience.items.${key}.organization`)}</strong>
                    <span>{t(`experience.items.${key}.title`)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
