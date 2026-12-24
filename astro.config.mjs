// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { codeBlockTransformer } from './src/lib/shiki-code-block.mjs';

// https://astro.build/config
export default defineConfig({
  // TODO: substitua pelo domínio definitivo (usado no RSS, canonical e hreflang).
  site: 'https://cleberribeiro.com',
  trailingSlash: 'ignore',
  server: {
    // Libera o domínio (e subdomínios, ex.: www) no `astro dev` e `astro preview`.
    allowedHosts: ['.cleberribeiro.com', '.cleberribeiro.com.br'],
  },
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
      transformers: [codeBlockTransformer()],
    },
  },
  fonts: [
    {
      name: 'Zilla Slab',
      cssVariable: '--font-zilla-slab',
      provider: fontProviders.google(),
      weights: [600, 700],
      styles: ['normal', 'italic'],
      fallbacks: ['serif'],
    },
    {
      // Lato não possui peso 600 no Google Fonts; 700 é usado no lugar.
      name: 'Lato',
      cssVariable: '--font-lato',
      provider: fontProviders.google(),
      weights: [400, 700],
      styles: ['normal', 'italic'],
      fallbacks: ['sans-serif'],
    },
    {
      name: 'Red Hat Mono',
      cssVariable: '--font-red-hat-mono',
      provider: fontProviders.google(),
      weights: [400, 500, 700],
      styles: ['normal'],
      fallbacks: ['monospace'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
