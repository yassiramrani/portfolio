import { FiDownload } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import type { Resume } from '../data/portfolio';

export default function CvDownloads({ files, compact = false, onSelect }: {
  files: Resume[];
  compact?: boolean;
  onSelect?: () => void;
}) {
  const { t, i18n } = useTranslation();
  if (!files.length) return null;
  const first = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
  const ordered = [...files].sort((a, b) => Number(b.language === first) - Number(a.language === first));
  return (
    <div className={compact ? 'nav-downloads' : 'cv-downloads'} role="group" aria-label={t('nav.resume')}>
      {ordered.map(({ language, url, filename }, index) => {
        const label = t(`cv.download.${language}`);
        return (
          <a key={language} className={compact ? 'nav-resume' : `button button-${index === 0 ? 'primary' : 'secondary'}`}
            href={url} hrefLang={language} download={filename} onClick={onSelect}
            aria-label={label} title={label}>
            <FiDownload aria-hidden="true" />
            {compact ? <bdi>CV {language.toUpperCase()}</bdi> : label}
          </a>
        );
      })}
    </div>
  );
}
