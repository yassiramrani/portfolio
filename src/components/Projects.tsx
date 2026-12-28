import { useState } from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { archiveProjects, categories, featuredProjects, type Category } from '../data/portfolio';
import TangerScope from './TangerScope';

export default function Projects({ id }: { id: string }) {
  const { t } = useTranslation();
  const [category, setCategory] = useState<Category>('all');
  const shown = archiveProjects.filter((project) => category === 'all' || category === project.category);

  return (
    <section id={id} className="section-shell work-section" aria-labelledby="work-title">
      <div className="layout-grid">
        <header className="section-intro">
          <h2 id="work-title">{t('work.title')}</h2>
          <p>{t('work.intro')}</p>
        </header>
        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <article className={`featured-project project-${index + 1}`} id={`project-${project.id}`} key={project.id}>
              <div className="project-body">
                <div className="project-heading">
                  <h3>{project.title}</h3>
                  <p>{t(`work.featured.${project.id}.summary`)}</p>
                </div>
                <dl className="project-proof">
                  {['contribution', 'outcome'].map((label) => (
                    <div key={label}>
                      <dt>{t(`work.labels.${label}`)}</dt>
                      <dd>{t(`work.featured.${project.id}.${label}`)}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="tech-list" aria-label={t('work.techLabel', { project: project.title })}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              {project.id === 'tangerscope' && <TangerScope />}
              {project.repository && (
                <div className="project-actions">
                  <a href={project.repository} target="_blank" rel="noreferrer">
                    <FiGithub aria-hidden="true" /> {t('work.repository')}
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
        <section className="project-archive" aria-labelledby="archive-title">
          <header>
            <h3 id="archive-title">{t('work.archiveTitle')} <span aria-live="polite">({shown.length})</span></h3>
            <div className="project-filters" role="group" aria-label={t('work.filterLabel')}>
              {categories.map((value) => (
                <button type="button" key={value} onClick={() => setCategory(value)} aria-pressed={category === value}>
                  {t(`work.filters.${value}`)}
                </button>
              ))}
            </div>
          </header>
          <ul>
            {shown.map((project) => (
              <li key={project.id}>
                <strong>{project.title}</strong>
                <span>{t(`work.archive.${project.id}`)}</span>
                <div className="archive-meta">
                  <bdi>{project.stack.join(' · ')}</bdi>
                  {project.repository && (
                    <a href={project.repository} target="_blank" rel="noreferrer"
                      aria-label={t('work.repositoryFor', { project: project.title })}>
                      <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
