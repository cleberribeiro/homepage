export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pt';

export const htmlLang: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };
export const dateLocale: Record<Locale, string> = { pt: 'pt-BR', en: 'en-US' };

/** Rotas estáticas por idioma (chave lógica → caminho sem prefixo de idioma). */
export const routes = {
  home: { pt: '', en: '' },
  about: { pt: 'sobre', en: 'about' },
  archive: { pt: 'arquivo', en: 'archive' },
  notes: { pt: 'notas', en: 'notes' },
  rss: { pt: 'rss.xml', en: 'rss.xml' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export const ui = {
  pt: {
    'site.title': 'Cleber Ribeiro — Caderno Técnico',
    'site.description': 'Jardim digital e TILs de Cleber Ribeiro: arquitetura, sistemas distribuídos, Go e nuvem.',
    'nav.writing': 'Escritos',
    'nav.about': 'Sobre',
    'nav.main': 'Navegação principal',
    'lang.label': 'Idioma',
    'theme.toLight': 'Ativar tema claro',
    'theme.toDark': 'Ativar tema escuro',
    'hero.title': 'Caderno técnico de Cleber Ribeiro.',
    'hero.bio': 'Engenheiro de software. Anotações públicas sobre arquitetura, sistemas distribuídos e o que aprendo no caminho — ensaios longos e TILs curtos.',
    'feed.heading': 'Escritos recentes',
    'feed.all': 'Todos',
    'feed.articles': 'Artigos',
    'feed.tils': 'TILs',
    'feed.filter': 'Filtrar escritos',
    'feed.empty': 'Nada por aqui com esse filtro.',
    'feed.archive': 'Ver arquivo completo por ano →',
    'badge.article': 'Artigo',
    'badge.til': 'TIL',
    'meta.readingTime': (min: number) => `${min} min`,
    'note.back': '← Voltar',
    'note.prev': '← Anterior',
    'note.next': 'Próximo →',
    'note.prevArticle': '← Artigo anterior',
    'note.nextArticle': 'Próximo artigo →',
    'note.comments': 'Comentários',
    'note.loadComments': 'Carregar comentários',
    'note.copy': 'Copiar',
    'note.copied': 'Copiado',
    'note.updated': 'Atualizado em',
    'missing.title': 'Esta nota ainda não existe em português.',
    'missing.body': 'Ela foi escrita originalmente em inglês. Você pode lê-la no idioma original ou voltar para o caderno em português.',
    'missing.read': 'Ler em inglês →',
    'missing.home': 'Ir para o início',
    'author.bio': 'Engenheiro de software. Escreve sobre arquitetura, sistemas e o ofício de construir software com calma.',
    'archive.title': 'Arquivo',
    'archive.lead': 'Todos os escritos, do mais recente ao mais antigo.',
    'about.title': 'Sobre',
    'callout.note': 'Nota prática',
    'callout.warning': 'Ponto de atenção',
    'footer.rss': 'RSS',
    'notFound.title': 'Página não encontrada',
    'notFound.body': 'O endereço que você procurou não existe (ou mudou de lugar).',
    'notFound.home': '← Voltar ao início',
  },
  en: {
    'site.title': 'Cleber Ribeiro — Engineering Notebook',
    'site.description': "Cleber Ribeiro's digital garden and TILs: architecture, distributed systems, Go and cloud.",
    'nav.writing': 'Writing',
    'nav.about': 'About',
    'nav.main': 'Main navigation',
    'lang.label': 'Language',
    'theme.toLight': 'Switch to light theme',
    'theme.toDark': 'Switch to dark theme',
    'hero.title': "Cleber Ribeiro's engineering notebook.",
    'hero.bio': 'Software engineer. Public notes on architecture, distributed systems and what I learn along the way — long-form essays and short TILs.',
    'feed.heading': 'Recent writing',
    'feed.all': 'All',
    'feed.articles': 'Articles',
    'feed.tils': 'TILs',
    'feed.filter': 'Filter writing',
    'feed.empty': 'Nothing here for this filter.',
    'feed.archive': 'See the full archive by year →',
    'badge.article': 'Article',
    'badge.til': 'TIL',
    'meta.readingTime': (min: number) => `${min} min`,
    'note.back': '← Back',
    'note.prev': '← Previous',
    'note.next': 'Next →',
    'note.prevArticle': '← Previous article',
    'note.nextArticle': 'Next article →',
    'note.comments': 'Comments',
    'note.loadComments': 'Load comments',
    'note.copy': 'Copy',
    'note.copied': 'Copied',
    'note.updated': 'Updated on',
    'missing.title': 'This note is not available in English yet.',
    'missing.body': 'It was originally written in Portuguese. You can read it in the original language or head back to the English notebook.',
    'missing.read': 'Read in Portuguese →',
    'missing.home': 'Go to home',
    'author.bio': 'Software engineer. Writes about architecture, systems and the craft of building software calmly.',
    'archive.title': 'Archive',
    'archive.lead': 'Everything written here, newest first.',
    'about.title': 'About',
    'callout.note': 'Practical note',
    'callout.warning': 'Heads up',
    'footer.rss': 'RSS',
    'notFound.title': 'Page not found',
    'notFound.body': 'The address you were looking for does not exist (or has moved).',
    'notFound.home': '← Back to home',
  },
} as const;

export type UIKey = keyof (typeof ui)['pt'];

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getLocale(astroLocale: string | undefined): Locale {
  return isLocale(astroLocale) ? astroLocale : defaultLocale;
}

export function t<L extends Locale>(locale: L) {
  return <K extends UIKey>(key: K): (typeof ui)[L][K] => ui[locale][key];
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt';
}

/** Monta um caminho localizado: localePath('en', 'about') → '/en/about'. */
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  return clean ? `${prefix}/${clean}` : `${prefix}/`;
}

export function routePath(locale: Locale, key: RouteKey, ...rest: string[]): string {
  return localePath(locale, [routes[key][locale], ...rest].filter(Boolean).join('/'));
}
