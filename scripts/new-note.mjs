#!/usr/bin/env node
// Cria uma nota MDX com frontmatter preenchido. Usado pelo Makefile:
//   node scripts/new-note.mjs <til|article> "<título>" [pt|en]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [type, title, lang = 'pt'] = process.argv.slice(2);

if (!['til', 'article'].includes(type) || !title?.trim()) {
  console.error('Uso: make til t="Título"  |  make article t="Título"  [lang=en]');
  process.exit(1);
}
if (!['pt', 'en'].includes(lang)) {
  console.error(`Idioma inválido: "${lang}" (use pt ou en)`);
  process.exit(1);
}

const slug = title
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 80);

if (!slug) {
  console.error('Não foi possível gerar um slug a partir do título.');
  process.exit(1);
}

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const dir = join('src', 'content', lang);
const file = join(dir, `${slug}.mdx`);

if (existsSync(file)) {
  console.error(`Já existe: ${file}`);
  process.exit(1);
}

const q = (s) => `'${s.replace(/'/g, "''")}'`;
const frontmatter = [
  '---',
  `title: ${q(title.trim())}`,
  `type: ${type}`,
  `date: ${today}`,
  'tags: []',
  ...(type === 'article' ? ["summary: ''"] : []),
  'draft: true',
  '---',
  '',
  '',
].join('\n');

mkdirSync(dir, { recursive: true });
writeFileSync(file, frontmatter);
console.log(`Criado: ${file}  (draft: true — mude para false para publicar)`);
