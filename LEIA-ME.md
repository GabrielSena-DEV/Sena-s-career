# Site pessoal — Gabriel Sena

Modo Atleta / Dark Mode de Alta Performance.

## Rodar
```
python servidor.py
```
(ou abra o `index.html` direto no navegador)

## Editar
- **Projetos:** array `PROJETOS` no topo do `script.js` (título, descrição, stack, imagem e links; enquanto vazio, mostra "Em obras...").
- **Dados / Power BI:** array `DADOS` no `script.js` (mesmo formato dos projetos; vazio mostra "Em obras...").
- **Galeria:** array `GALERIA` no `script.js` (arquivo, categoria `tech|esporte|palco`, legenda).
- **Níveis das linguagens:** array `SKILLS` no `script.js`.
- **Links de contato:** seção `#contato` no `index.html` (procure o `TODO`).
- **Cor de destaque:** `--accent` no topo do `style.css` (`#FF5722` laranja ou `#00FF66` verde).
- **Imagens dos projetos:** `assets/img/proj-*.jpg` (capturas de tela). Troque por prints reais quando quiser.
- **Fotos:** coloque os originais numa pasta e rode `python otimizar_imagens.py <pasta>`.

## Publicar grátis
GitHub Pages, Netlify ou Vercel: basta enviar esta pasta.
