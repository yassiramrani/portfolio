import { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Monthly PM2.5 averages from the TangerScope annual simulation, Dec 2025 to Nov 2026.
// Rounded to one decimal place. These are synthetic readings, not air quality reports.
const districts = [
  { name: 'Mghogha', values: [44, 44, 43.9, 39.9, 40, 40, 38, 38.1, 37.9, 40.9, 41.1, 41] },
  { name: 'Centre-ville', values: [31.5, 31.6, 31.5, 27.6, 27.5, 27.6, 25.5, 25.6, 25.4, 28.6, 28.6, 28.5] },
  { name: 'Malabata', values: [23.6, 23.5, 23.5, 19.5, 19.4, 19.5, 17.5, 17.6, 17.5, 20.5, 20.6, 20.7] },
  { name: 'Marshan', values: [17.6, 17.6, 17.4, 13.6, 13.6, 13.5, 11.4, 11.5, 11.2, 14.5, 14.6, 14.6] },
];

export default function TangerScope() {
  const [month, setMonth] = useState(0);
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage;
  const date = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short' });
  const number = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 });
  return (
    <figure className="scope-chart">
      <figcaption>
        <span>{t('work.chart.title')} <bdi>PM2.5 · µg/m³</bdi></span>
        <select aria-label={t('work.chart.month')} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
          {districts[0].values.map((_, index) => (
            <option key={index} value={index}>{date.format(new Date(2025, 11 + index, 1))}</option>
          ))}
        </select>
      </figcaption>
      <dl aria-live="polite" aria-atomic="true">
        {districts.map(({ name, values }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd><span aria-hidden="true" style={{ width: `${values[month] * 2}%` }} />{number.format(values[month])}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
