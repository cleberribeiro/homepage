# Jardim Digital & TIL — automação Zero-Admin (Git + MDX)
#   make til t="Título do aprendizado"            → src/content/pt/<slug>.mdx
#   make article t="Título do ensaio" lang=en     → src/content/en/<slug>.mdx

lang ?= pt

.PHONY: help til article dev build preview

help:
	@echo 'make til t="..." [lang=pt|en]      novo TIL'
	@echo 'make article t="..." [lang=pt|en]  novo artigo'
	@echo 'make dev | build | preview'

til article:
	@test -n "$(t)" || { echo 'Informe o título: make $@ t="..."'; exit 1; }
	@node scripts/new-note.mjs $@ "$(t)" $(lang)

dev:
	npm run dev

build:
	npm run build

preview:
	npm run preview
