// Configuração central do site. Itens marcados com TODO são placeholders.
export const SITE = {
  author: 'Cleber Ribeiro',
  initials: 'CR',
  social: {
    github: 'https://github.com/cleberribeiro',
    // TODO: confirme o slug do seu perfil no LinkedIn.
    linkedin: 'https://www.linkedin.com/in/cleber-ribeiro-dev',
  },
} as const;

// Giscus — gere os valores em https://giscus.app
// Enquanto repoId/categoryId estiverem vazios, a seção de comentários não é renderizada.
export const GISCUS = {
  repo: 'cleberribeiro/homepage', // TODO: repositório público com Discussions ativado
  repoId: '', // TODO: ex. "R_kgDO..."
  category: 'Comentários', // TODO: nome da categoria de Discussions
  categoryId: '', // TODO: ex. "DIC_kwDO..."
  mapping: 'pathname',
} as const;

export const giscusEnabled = Boolean(GISCUS.repoId && GISCUS.categoryId);
