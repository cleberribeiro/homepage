// Envolve cada bloco de código Markdown/MDX em <figure> com barra superior
// (caminho do arquivo ou linguagem + botão Copiar) e <figcaption> opcional.
// Uso no MDX:  ```go title="cmd/main.go" caption="Ponto de entrada"
const attr = (raw, name) => new RegExp(`${name}="([^"]*)"`).exec(raw ?? '')?.[1];

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

/** @returns {import('shiki').ShikiTransformer} */
export function codeBlockTransformer() {
  return {
    name: 'caderno:code-block',
    root(root) {
      const pre = root.children.find((n) => n.type === 'element' && n.tagName === 'pre');
      if (!pre) return;
      const raw = this.options.meta?.__raw;
      const title = attr(raw, 'title');
      const caption = attr(raw, 'caption');
      const lang = this.options.lang && this.options.lang !== 'plaintext' ? this.options.lang : '';

      const bar = el('div', { class: 'code-bar' }, [
        el('span', { class: title ? 'code-title' : 'code-lang' }, [text(title ?? lang)]),
        el('button', { type: 'button', class: 'code-copy', 'data-copy': '', hidden: true }, [text('Copiar')]),
      ]);
      const children = [bar, pre];
      if (caption) children.push(el('figcaption', { class: 'code-caption' }, [text(caption)]));

      root.children = [el('figure', { class: 'code-block' }, children)];
    },
  };
}
