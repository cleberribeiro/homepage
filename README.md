# Caderno Técnico — Cleber Ribeiro

Jardim digital & TIL em **Astro 7 + MDX + Tailwind CSS 4**, bilíngue (PT na raiz, EN em `/en/`).
Arquitetura Zero-Admin: sem banco de dados nem CMS — cada nota é um `.mdx` versionado no Git.
Especificação visual: [`DESIGN.md`](./DESIGN.md).

## Comandos

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # gera dist/
npm run preview

make til t="O que aprendi hoje"              # src/content/pt/<slug>.mdx
make article t="Título do ensaio" lang=en    # src/content/en/<slug>.mdx
```

Notas novas nascem com `draft: true` (visíveis só em `npm run dev`). Mude para `false` para publicar.

## Conteúdo

```
src/content/
  pt/<slug>.mdx   → /notas/<slug>
  en/<slug>.mdx   → /en/notes/<slug>
```

Frontmatter (validado com Zod em `src/content.config.ts`):

| Campo            | Tipo                   | Obrigatório                    |
| ---------------- | ---------------------- | ------------------------------ |
| `title`          | string                 | sim                            |
| `type`           | `'article' \| 'til'`   | sim                            |
| `date`           | `YYYY-MM-DD`           | sim                            |
| `tags`           | string[]               | sim                            |
| `summary`        | string                 | não (usado em artigos)         |
| `draft`          | boolean                | não (padrão `false`)           |
| `translationKey` | string                 | não — liga traduções com slugs diferentes |

Traduções são pareadas pelo mesmo nome de arquivo nas duas pastas (ou pelo mesmo `translationKey`).
Sem tradução, o seletor `PT | EN` leva a uma página de aviso em vez de 404.

No MDX, `<Callout type="note|warning" title="…">` está disponível sem import, e blocos de código
aceitam `title="caminho/arquivo.ext"` e `caption="…"`:

````md
```go title="cmd/main.go" caption="Ponto de entrada"
func main() {}
```
````

## Configuração pendente

- `astro.config.mjs` → `site` (domínio definitivo).
- `src/config.ts` → link do LinkedIn e dados do Giscus (`repoId`, `categoryId`, `category`).
- `public/avatar.svg` → ilustração definitiva.
