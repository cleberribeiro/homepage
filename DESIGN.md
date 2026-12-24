# DESIGN.md — Caderno Técnico (Cleber Ribeiro)

Especificação visual e arquitetural para o jardim digital e blog técnico em **Astro + Tailwind CSS + MDX**. Este documento consolida as decisões de identidade, tokens, tipografia, componentes e acessibilidade para implementação fiel por agentes de código.

---

## 1. Princípios e Restrições Visuais

- **Atmosfera:** Editorial técnico ("caderno de engenharia aberto"), orgânica, madura e atemporal. A leitura prolongada e a clareza da hierarquia tipográfica têm prioridade absoluta sobre qualquer efeito visual.
- **Hierarquia plana (*Flat Editorial*):** A separação entre blocos acontece por espaço negativo, variação sutil de superfície (`--bg-primary` vs. `--bg-surface`) e divisores finos de `1px` (`--border`), sem sombras projetadas.
- **O que evitar estritamente:**
  - Gradientes neon, brilhos (*glows*), *glassmorphism* (`backdrop-blur`) ou sombras pesadas.
  - Imagens de capa ou *thumbnails* na listagem da Home ou nos cards de artigos.
  - Repetição do avatar ilustrado no Header global (o Header usa exclusivamente o selo tipográfico `CR`).
  - Excesso de decorações, ícones literais/caricatos, contadores numéricos decorativos ou texto promocional.

---

## 2. Design Tokens (Light Mode & Dark Mode)

Todas as cores operam sobre variáveis CSS semânticas declaradas em `:root` e `.dark`, evitando cores arbitrárias nos componentes Astro/MDX.

| Variável CSS     | Papel Semântico                              | Light Mode (Hex) | Dark Mode (Hex) | Classe Tailwind Sugerida |
| :--------------- | :------------------------------------------- | :--------------- | :-------------- | :----------------------- |
| `--bg-primary`   | Fundo principal da página (papel natural)    | `#F6F4EF`        | `#161513`       | `bg-primary`             |
| `--bg-surface`   | Superfície de código, callouts, pills `TIL`  | `#ECE8DF`        | `#201E1B`       | `bg-surface`             |
| `--text-primary` | Texto principal, títulos e ícones ativos     | `#1C1917`        | `#F2EFE9`       | `text-primary`           |
| `--text-secondary`| Metadados, timestamps, legendas e resumos   | `#57534E`        | `#A8A29E`       | `text-secondary`         |
| `--accent`       | Cor única de destaque (links, bordas, selo)  | `#B45309`        | `#D97706`       | `text-accent` / `bg-accent` |
| `--border`       | Divisores horizontais e bordas de containers | `#D6D0C4`        | `#2E2A25`       | `border-subtle`          |

### Definição CSS Base (`src/styles/tokens.css`)

```css
:root {
  --bg-primary: #F6F4EF;
  --bg-surface: #ECE8DF;
  --text-primary: #1C1917;
  --text-secondary: #57534E;
  --accent: #B45309;
  --border: #D6D0C4;
}

.dark {
  --bg-primary: #161513;
  --bg-surface: #201E1B;
  --text-primary: #F2EFE9;
  --text-secondary: #A8A29E;
  --accent: #D97706;
  --border: #2E2A25;
}
```

### Mapeamento Tailwind CSS (`tailwind.config.mjs`)

```js
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'var(--bg-primary)',
        surface: 'var(--bg-surface)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-secondary)',
        accent: 'var(--accent)',
        subtle: 'var(--border)',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
        mono: ['"Red Hat Mono"', 'monospace'],
      },
      maxWidth: {
        reading: '720px',
      },
    },
  },
};
```

---

## 3. Escala Tipográfica e Ritmo

- **Famílias (Google Fonts):**
  - **Títulos (`H1`, `H2`, `H3`):** `Zilla Slab` (pesos `600` e `700`) — presença robusta e artesanal.
  - **Corpo e UI (`p`, `li`, `nav`):** `Lato` (pesos `400`, `600`, `700`) — alta legibilidade em leitura contínua.
  - **Monoespaçada (código, datas, badges, tags):** `Red Hat Mono` (pesos `400`, `500`, `700`) — precisão tabular (`tabular-nums`).

| Nível / Papel          | Fonte          | Tamanho (Desktop / Mobile) | Peso (`font-weight`) | Altura de Linha (`line-height`) | `letter-spacing` |
| :--------------------- | :------------- | :------------------------- | :------------------- | :------------------------------ | :--------------- |
| `H1` (`display-lg`)    | `Zilla Slab`   | `40px` / `30px`            | `700`                | `46px` / `36px`                 | `-0.02em`        |
| `H2` (`headline-md`)   | `Zilla Slab`   | `26px` / `22px`            | `700`                | `34px` / `30px`                 | `-0.02em`        |
| `H3` / Título de Card  | `Zilla Slab`   | `20px`                     | `700`                | `28px`                          | `-0.01em`        |
| Subtítulo / Lead       | `Lato`         | `18px`                     | `400`                | `28px`                          | `0`              |
| Corpo de Artigo (`lg`) | `Lato`         | `18px`                     | `400`                | `30px`                          | `0`              |
| Corpo Compacto / Bio   | `Lato`         | `16px`                     | `400`                | `26px`                          | `0`              |
| UI / Links de Nav      | `Lato`         | `14px`                     | `600`                | `20px`                          | `0.01em`         |
| Metadados / Tags / Data| `Red Hat Mono` | `12px`                     | `500`                | `18px`                          | `0.02em`         |
| Bloco de Código        | `Red Hat Mono` | `14px`                     | `400`                | `22px`                          | `0`              |

- **Largura e Ritmo:**
  - Container principal centralizado com `max-width: 720px` (equivalente a `~68ch`), `margin-inline: auto` e padding lateral de `24px` (`16px` no header mobile).
  - Espaçamento vertical generoso: `48px` (`pt-12`) no topo do conteúdo principal, `24px` entre parágrafos e `32px` antes de subtítulos `H2`.

---

## 4. Especificação de Componentes

### 4.1 Header Global
- **Esquerda (Marca Tipográfica):** Selo quadrado com `width: 28px`, `height: 28px`, `border-radius: 4px`, fundo `--accent` (`#B45309` no claro) e iniciais `CR` em `Red Hat Mono` `700` na cor `#F6F4EF`, seguido do nome `Cleber Ribeiro` em `Lato` `600` (`--text-primary`). **Nunca exibir avatar no Header.**
- **Direita (Navegação e Controles):**
  - Links de navegação: `Escritos` e `Sobre` (item ativo destacado em `--accent`, inativos em `--text-secondary` com hover em `--text-primary`).
  - Seletor minimalista de idioma: `PT | EN` em `Red Hat Mono` `12px`, com o idioma ativo em `--text-primary` / `--accent` e o inativo em `--text-secondary`.
  - Botão discreto de alternância de tema (Claro/Escuro) com borda `1px solid var(--border)`, `border-radius: 6px` e `aria-label` dinâmico.

### 4.2 Hero & Card de Autor (Uso Exclusivo do Avatar)
O avatar circular em ilustração *line-art* (traço escuro sobre fundo neutro, `rounded-full`, borda `1px solid var(--border)`) aparece exclusivamente nestes três contextos:
- **Hero da Home:** `72px × 72px` posicionado à esquerda do `H1` e da micro-bio de 2 linhas, acompanhado dos links sociais (`GitHub`, `LinkedIn`, `RSS`).
- **Cabeçalho da Página Sobre:** `100px × 100px` alinhado ao lado do `H1` ("Olá, eu sou o Cleber Ribeiro.") e resumo de 1 linha.
- **Card de Assinatura no Rodapé do Artigo:** `48px × 48px` dentro de caixa editorial delimitada por borda superior espessa (`2px solid var(--text-primary)`), com nome em destaque, links `GitHub` e `LinkedIn` alinhados à direita e bio de 2 linhas.

### 4.3 Barra de Filtro e Feed Cronológico Unificado
- **Barra de Filtro:** Linha única com `Todos` (ativo em fundo `--accent` e texto `#F6F4EF`), `Artigos`, `TILs`, separador vertical discreto `|` (`--border`) e pills de tags temáticas (`#go`, `#arquitetura`, `#aws`, `#sistemas`) em `--bg-surface`.
- **Diferenciação Visual no Feed (agrupado por Mês/Ano em caixa alta monoespaçada):**
  - **`type: "article"` (Artigos & Ensaios):**
    - Linha 1 (metadados): Data monoespaçada (`08 DEZ`) + badge `ARTIGO` + tag (`#arquitetura`) + tempo de leitura (`8 min`).
    - Linha 2: Título em `Zilla Slab` `20px` peso `700`, com transição de hover para `--accent`.
    - Linha 3: Resumo objetivo de 1 linha em `--text-secondary`.
  - **`type: "til"` (Today I Learned):**
    - Estrutura compacta em linha única (sem parágrafo de resumo): Data monoespaçada (`07 DEZ`) + badge `TIL` com fundo `--bg-surface` e borda `1px solid var(--border)` + tag (`#go`) + título direto do aprendizado em `Lato` `16px`.
- **Rodapé do Feed:** Link limpo `Ver arquivo completo por ano →` em `Red Hat Mono` `--accent`.

### 4.4 Elementos de Conteúdo MDX (Artigos & TILs)
- **Blocos de Código:** Container com fundo `--bg-surface`, borda `1px solid var(--border)`, `border-radius: 8px`, barra superior discreta com caminho do arquivo e botão `Copiar` no canto superior direito (feedback visual temporário para `Copiado`), além de `<figcaption>` opcional abaixo em `Red Hat Mono` `12px`.
- **Blockquotes:** Borda lateral esquerda `3px solid var(--accent)`, `padding-left: 24px`, texto em `Zilla Slab` itálico `18px` e atribuição opcional em `--text-secondary`.
- **Callouts Informativos ("Nota prática" / "Ponto de atenção"):** Caixa em `--bg-surface` com borda `1px solid var(--border)`, `border-radius: 8px`, ícone discreto em `--accent`, título curto em `Lato` `600` e texto em `--text-secondary`.
- **Comentários (Giscus):** Seção discreta ao final do artigo (abaixo do Card de Autor e acima da navegação `Artigo anterior / Próximo artigo`), isolada por divisor `1px solid var(--border)` e configurada com tema customizado alinhado às variáveis `--bg-primary`, `--bg-surface` e `--accent`.

---

## 5. Regras de Responsividade e Acessibilidade

- **Mobile (`< 640px`):**
  - `H1` reduz de `40px` para `30px` (`line-height: 36px`).
  - No Hero da Home e no Card de Autor, o avatar empilha acima do texto (`flex-col`).
  - Nos itens `type: "til"`, o bloco `[Data + Badge + Tag]` permanece agrupado na primeira linha e o título quebra limpo abaixo sem truncamento.
  - A barra de filtro e os metadados usam `flex-wrap` com `gap: 8px` para evitar overflow horizontal.
  - A navegação `Anterior / Próximo` passa de 2 colunas para 1 coluna.
- **Acessibilidade (WCAG AA):**
  - Contraste mínimo garantido de `4.5:1` para todo texto em `--text-primary`, `--text-secondary` e `--accent` sobre `--bg-primary` (sobre `--bg-surface` `#ECE8DF`, usar `#78350F` ou `--text-primary` em textos pequenos para manter `>= 4.5:1`).
  - Bordas e elementos não textuais mantêm contraste mínimo de `3.0:1`.
  - Navegação por teclado com anel de foco visível (`focus-visible:ring-2 focus-visible:ring-[var(--accent)]`).
  - Respeito a `prefers-reduced-motion`: transições limitadas a cor e opacidade (`150ms ease-out`), sem animações de layout ou movimento contínuo.
