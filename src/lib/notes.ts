import { getCollection, type CollectionEntry } from 'astro:content';
import { isLocale, routePath, type Locale } from '../i18n/ui';

export type Note = CollectionEntry<'notes'>;

export const noteLocale = (note: Note): Locale => {
  const prefix = note.id.split('/')[0];
  if (!isLocale(prefix)) throw new Error(`Nota fora de uma pasta de idioma: ${note.id}`);
  return prefix;
};

export const noteSlug = (note: Note): string => note.id.split('/').slice(1).join('/');

export const translationKey = (note: Note): string => note.data.translationKey ?? noteSlug(note);

export const noteUrl = (note: Note, locale: Locale = noteLocale(note)): string =>
  routePath(locale, 'notes', noteSlug(note));

const byDateDesc = (a: Note, b: Note) =>
  b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title);

/** Todas as notas publicáveis (rascunhos aparecem só em `astro dev`). */
export async function getAllNotes(): Promise<Note[]> {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort(byDateDesc);
}

export async function getNotes(locale: Locale): Promise<Note[]> {
  return (await getAllNotes()).filter((n) => noteLocale(n) === locale);
}

export function findTranslation(note: Note, all: Note[], target: Locale): Note | undefined {
  const key = translationKey(note);
  return all.find((n) => noteLocale(n) === target && translationKey(n) === key);
}

/** Tempo de leitura estimado (~220 palavras/min) a partir do corpo bruto do MDX. */
export function readingTime(note: Note): number {
  const text = (note.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*(import|export)\s.*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Tags ordenadas por frequência (desempate alfabético). */
export function topTags(notes: Note[], limit = 6): string[] {
  const count = new Map<string, number>();
  for (const n of notes) for (const tag of n.data.tags) count.set(tag, (count.get(tag) ?? 0) + 1);
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([tag]) => tag);
}

/** Vizinhos cronológicos do mesmo tipo e idioma (lista em ordem decrescente). */
export function siblings(note: Note, notes: Note[]) {
  const same = notes.filter((n) => n.data.type === note.data.type);
  const i = same.findIndex((n) => n.id === note.id);
  return { newer: i > 0 ? same[i - 1] : undefined, older: i >= 0 ? same[i + 1] : undefined };
}

export function groupByMonth(notes: Note[]): { key: string; date: Date; items: Note[] }[] {
  const groups: { key: string; date: Date; items: Note[] }[] = [];
  for (const n of notes) {
    const d = n.data.date;
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    const last = groups.at(-1);
    if (last?.key === key) last.items.push(n);
    else groups.push({ key, date: d, items: [n] });
  }
  return groups;
}

/**
 * Rotas de nota para um idioma: as notas do próprio idioma e, para notas que
 * só existem no outro idioma, uma página de aviso (evita 404 no seletor PT | EN).
 */
export async function notePaths(locale: Locale) {
  const all = await getAllNotes();
  const own = all.filter((n) => noteLocale(n) === locale);
  const ownSlugs = new Set(own.map(noteSlug));
  const foreign = all.filter(
    (n) => noteLocale(n) !== locale && !findTranslation(n, all, locale) && !ownSlugs.has(noteSlug(n)),
  );
  return [
    ...own.map((note) => ({ params: { slug: noteSlug(note) }, props: { note, missing: undefined } })),
    ...foreign.map((original) => ({ params: { slug: noteSlug(original) }, props: { note: undefined, missing: original } })),
  ];
}
