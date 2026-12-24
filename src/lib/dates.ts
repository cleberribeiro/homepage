import { dateLocale, type Locale } from '../i18n/ui';

// Datas do frontmatter (YYYY-MM-DD) são interpretadas em UTC: formatamos em UTC
// para não “voltar um dia” em fusos negativos.
const fmt = (locale: Locale, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(dateLocale[locale], { timeZone: 'UTC', ...opts });

const stripDot = (s: string) => s.replace(/\./g, '');

/** "08 DEZ" / "08 DEC" */
export function shortDate(date: Date, locale: Locale): string {
  const day = fmt(locale, { day: '2-digit' }).format(date);
  const month = stripDot(fmt(locale, { month: 'short' }).format(date)).toUpperCase();
  return `${day} ${month}`;
}

/** "DEZEMBRO 2026" / "DECEMBER 2026" */
export function monthYear(date: Date, locale: Locale): string {
  const month = fmt(locale, { month: 'long' }).format(date);
  return `${month} ${date.getUTCFullYear()}`.toUpperCase();
}

/** "24 de dezembro de 2026" / "December 24, 2026" */
export function longDate(date: Date, locale: Locale): string {
  return fmt(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
