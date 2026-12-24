import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNotes, noteUrl } from './notes';
import { htmlLang, t, type Locale } from '../i18n/ui';

export async function rssFeed(locale: Locale, context: APIContext) {
  const tr = t(locale);
  const notes = await getNotes(locale);
  return rss({
    title: tr('site.title'),
    description: tr('site.description'),
    site: context.site ?? 'https://example.com',
    items: notes.map((note) => ({
      title: note.data.type === 'til' ? `TIL: ${note.data.title}` : note.data.title,
      pubDate: note.data.date,
      description: note.data.summary,
      categories: note.data.tags,
      link: noteUrl(note),
    })),
    customData: `<language>${htmlLang[locale]}</language>`,
  });
}
