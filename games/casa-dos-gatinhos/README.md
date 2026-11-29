# Casa dos Gatinhos — estrutura v1.10

A página pública permanece em `games/casa-dos-gatinhos.html`. O HTML é o ponto de entrada; estilos, lógica e áudio ficam separados.

## Pastas
- `css/style.css`: layout responsivo, aparência, animações e temas sazonais.
- `js/game.js`: dados dos pets, salvamento, personalidade, crescimento, cuidados, passeios, minijogos e eventos.
- `sounds/audio.js`: música de fundo e sons de miado gerados localmente com Web Audio.
- `assets/`: espaço para ilustrações, sprites e outros recursos visuais futuros.

## Cuidados ao desenvolver
1. Mudanças visuais devem ficar em `css/style.css`.
2. Mecânicas e regras devem ficar em `js/game.js`.
3. Áudio deve ser tratado em `sounds/audio.js`.
4. Imagens e sprites adicionais devem ficar em `assets/`.
5. A página HTML deve continuar leve, apenas ligando os arquivos.
6. Atualize os parâmetros de versão nos links, no catálogo e no cache offline ao publicar.

## Dados e compatibilidade
O tipo físico é salvo por gato em `bodyType`: `magro`, `normal` ou `gordinho`. Salvamentos antigos recebem `normal` automaticamente. Os acessórios também ficam vinculados individualmente a cada gato. Os dados antigos de acessório global são migrados para o pet selecionado.

A pasta de sons não depende de arquivos de áudio externos. A melodia e os miados são sintetizados no navegador; a música começa desligada e só toca após ação explícita do jogador.
