import { useTranslation } from 'react-i18next';
import type { certificationIds } from '../data/portfolio';

const oracleBadge = 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=9D0076783ABDE076CD27D96C63BE1D126376EC6B8021BE04FA45689CD45451CD';

export default function CertificationTitle({ id }: { id: typeof certificationIds[number] }) {
  const { t } = useTranslation();
  const title = t(`evidence.certifications.${id}.title`);
  return (
    <strong dir="auto">
      {id === 'oracleDb' ? (
        <a href={oracleBadge} target="_blank" rel="noopener noreferrer">{title} ↗</a>
      ) : title}
    </strong>
  );
}
