# Casa dos Gatinhos — estrutura v1.7

O jogo mantém a página pública em `games/casa-dos-gatinhos.html`, com arquivos de apresentação e lógica separados.

## Pastas
- `css/style.css`: estilos, layout responsivo, animações e temas sazonais.
- `js/game.js`: estado, salvamento local, cuidados, treinamento, minijogos, personalização e eventos.
- `assets/`: imagens, sons e outros recursos estáticos futuros.

## Como trabalhar
1. Alterações visuais ficam em `css/style.css`.
2. Regras e interações ficam em `js/game.js`.
3. Imagens e sons novos devem ficar em `assets/`.
4. A página HTML deve continuar leve, servindo como estrutura e ponto de entrada.
5. Atualize as versões nos links dos arquivos e no catálogo quando publicar mudanças.

O formato físico do gato é salvo por pet em `bodyType`: `magro`, `normal` ou `gordinho`. Salvamentos antigos recebem `normal` automaticamente.
