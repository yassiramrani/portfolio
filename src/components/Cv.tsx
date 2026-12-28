import { FiPrinter } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { cvProjects, cvEducation, cvLanguages, cvToolbox, internships, profile, type Resume } from '../data/portfolio';
import CertificationTitle from './CertificationTitle';
import CvDownloads from './CvDownloads';

export default function Cv({ id, files }: { id: string; files: Resume[] }) {
  const { t } = useTranslation();

  return (
    <section id={id} className="section-shell cv-section" aria-labelledby="cv-title">
      <div className="layout-grid">
        <header className="section-intro">
          <h2 id="cv-title">{t('cv.title')}</h2>
          <p>{t('cv.intro')}</p>
        </header>
        <div className="cv-actions">
          <CvDownloads files={files} />
          <button className="cv-print" type="button" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" /> {t('cv.print')}
          </button>
        </div>
        <article className="cv-document" aria-label={t('cv.documentLabel')}>
          <header className="cv-masthead">
            <div className="cv-identity">
              <h3>{profile.name}</h3>
              <p className="cv-role">{t('cv.role')}</p>
            </div>
            <ul className="cv-contact">
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a dir="ltr" href={profile.phoneHref}>{profile.phone}</a></li>
              <li>{t('cv.location')}</li>
              <li><a href={profile.portfolio}>{profile.portfolioHandle}</a></li>
              <li><a href={profile.linkedin}>{profile.linkedinHandle}</a></li>
              <li><a href={profile.github}>{profile.githubHandle}</a></li>
            </ul>
          </header>
          <p className="cv-summary">{t('cv.summary')}</p>
          <div className="cv-columns">
            <div className="cv-column">
              <section className="cv-block">
                <h4>{t('cv.experienceTitle')}</h4>
                <ol className="cv-record">
                  {internships.map((key) => (
                    <li key={key}>
                      <div className="cv-record-head">
                        <h5>{t(`experience.items.${key}.organization`)}</h5>
                        <span className="cv-period">{t(`experience.items.${key}.period`)}</span>
                      </div>
                      <p className="cv-record-org">{t(`experience.items.${key}.title`)}</p>
                      <p>{t(`experience.items.${key}.description`)}</p>
                    </li>
                  ))}
                </ol>
              </section>
              <section className="cv-block">
                <h4>{t('work.title')}</h4>
                <ul className="cv-projects">
                  {cvProjects.map(({ id: key, title }) => (
                    <li key={key}>
                      <strong>{title}</strong>
                      {' · '}{t(`cv.projects.${key}`)}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="cv-block">
                <h4>{t('experience.leadership')}</h4>
                <ul className="cv-plain-list">
                  {['president', 'loop'].map((key) => (
                    <li key={key}>
                      <strong>{t(`experience.items.${key}.organization`)}</strong>
                      <span>{t(`experience.items.${key}.title`)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <div className="cv-column">
              <section className="cv-block">
                <h4>{t('cv.skillsTitle')}</h4>
                <dl className="cv-toolbox">
                  {cvToolbox.map((group) => (
                    <div key={group.id}>
                      <dt>{t(`cv.toolbox.${group.id}`)}</dt>
                      <dd dir="ltr">{group.items.join(' · ')}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              <section className="cv-block">
                <h4>{t('cv.educationTitle')}</h4>
                <ul className="cv-plain-list">
                  {cvEducation.map((key) => (
                    <li key={key}>
                      <strong>{t(`cv.education.items.${key}.title`)}</strong>
                      <span>{t(`cv.education.items.${key}.organization`)}</span>
                      <em>{t(`cv.education.items.${key}.period`)}</em>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="cv-block">
                <h4>{t('cv.certificationsTitle')}</h4>
                <ul className="cv-plain-list">
                  {(['oracleJava', 'oracleDb'] as const).map((key) => (
                    <li key={key}>
                      <CertificationTitle id={key} />
                      <span>{t(`evidence.certifications.${key}.issuer`)}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="cv-block">
                <h4>{t('cv.languagesTitle')}</h4>
                <ul className="cv-language-list">
                  {cvLanguages.map(({ id, level }) => (
                    <li key={id}>
                      <span>{t(`cv.languages.${id}`)}</span>
                      <span className="cv-language-level">{t(`cv.languageLevels.${level}`)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
