# Haptic-Learn

Site de apresentação do Haptic-Learn, dispositivo háptico autônomo para apoiar o ensino de Língua Portuguesa a pessoas surdas.

O site é uma demonstração (simulador tátil e quiz) e não se conecta ao protótipo físico.

## Como rodar

Abra `index.html` no navegador. Não precisa instalar nada.

## Publicar no GitHub Pages

1. Envie esta pasta para um repositório.
2. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.

## Trocar a cor dos logos

Em `style.css`, no bloco `:root`:

- `--logo-hero`: cor do logo grande do topo (padrão: branco)
- `--logo-nav`: cor do ícone no menu (padrão: roxo escuro)

Os logos em `assets/` são brancos com fundo transparente. A cor vem do CSS.

## Estrutura

- `index.html`: conteúdo
- `style.css`: estilos e cores
- `script.js`: simulador e quiz
- `assets/`: logos
