## V4.29 — Interface, símbolos e pausas revisados
- Hub atualizado para v5.01: novidades mostram v4.29, v4.28 e v4.27; cards de Caça ao Tesouro e Uno sincronizados com v1.4; Palavras Cruzadas corrigido para 23 palavras; ícone de Acerte o Número fixado; descrições com reticências.
- Tetris v2.6: durante a pausa, a janela de retomada é a única ação disponível.
- Labirinto Fantasma v1.6 e Voo Desafiador v1.5: removidos botões de retomada duplicados; rótulos e comandos sem glifos problemáticos.
- Uno da Galera v1.4: verso das cartas e sentido do jogo em texto; números da mão maiores.
- Caça ao Tesouro v1.4: gelo e terra em texto, pausa com retorno ao Arcade e sem botão de retomada duplicado.
- Sudoku v1.4: novo jogo identificado por texto e ajuda com quebra de linha segura.
- Xadrez v1.3: link de volta ao Arcade e peças brancas com contraste reforçado.
- Palavras Cruzadas v2.9: pistas sem setas emoji e teclado acessível no rodapé do celular.
- Preservados os nomes das chaves e os dados de localStorage de todos os jogos.

## V4.28 — Correções mobile e salvamento de partidas
- Caça ao Tesouro atualizado para v1.2: mapa passa a respeitar a largura disponível no celular, com células que encolhem sem estourar a tela; botão “Jogar de novo” responde ao toque; texto da dica usa escala responsiva.
- Uno da Galera atualizado para v1.2: a rodada é salva imediatamente ao iniciar, além do salvamento periódico; ao restaurar, usa o número exato da rodada gravada.
- Preservadas as chaves e os formatos existentes do localStorage dos dois jogos.
- Cabeçalho e seção “Últimas novidades” sincronizados para v5.00; cache offline e versão do backup atualizados.

# Histórico de alterações — Jogos do Jhon

## V4.27 — Correções nos controles dos jogos
- Tetris Neon atualizado para v2.5: removido o joystick automático duplicado, mantido um único conjunto de controles na tela e retirados botões repetidos de girar e reiniciar. O conjunto permanece disponível no PC e no celular.
- Labirinto Fantasma atualizado para v1.5: o botão Pausar agora tem aparência claramente desabilitada quando a partida não pode ser pausada.
- Voo Desafiador atualizado para v1.4.
- Substituídos os símbolos de reinício/retorno que podiam aparecer como quadrados por rótulos em texto nos três jogos.
- Preservados os nomes das chaves e os formatos de dados já usados no localStorage.
- Atualizados catálogo, versão do Arcade e cache offline para v4.99.

## V4.26 — Tetris Neon revisado
- Atualizado Tetris Neon para v2.3.
- Corrigidos os efeitos de partículas das linhas eliminadas: preservam as cores reais das peças removidas.
- Pontuação de combos agora é arredondada para números inteiros.
- A partida pausa automaticamente quando o jogador troca de aba ou minimiza o navegador.
- Atualizados o catálogo, a versão do backup e o cache do aplicativo para v4.26.

## V4.25 — Forca revisada
- Atualizado Forca para v2.5.
- Corrigido erro ao pressionar letras no teclado antes de iniciar uma partida; entradas agora só são processadas com jogo ativo.
- Placar, pontos, sequência atual e melhor sequência passam a ser salvos no navegador e restaurados ao retornar.
- Corrigido o botão de zerar placar para funcionar também antes de iniciar o jogo e para limpar todos os recordes da sessão.
- Adicionado controle opcional de efeitos sonoros e feedback ao acertar ou errar letras.
- Melhorada a adaptação da barra de controles em telas estreitas.
- Atualizados o catálogo e o cache do aplicativo para v4.25.


## V4.24 — Campo Minado revisado
- Atualizado Campo Minado para v1.3.
- Adicionado suporte a teclado nas casas do tabuleiro, com foco visível e rótulos acessíveis que informam o estado e os números.
- Adicionado controle opcional de efeitos sonoros para abrir casas, marcar bandeiras, vencer ou perder.
- Recorde de menor tempo salvo separadamente por dificuldade e exibido ao selecionar o nível.
- Corrigida a limpeza do temporizador de toque longo ao reiniciar ou trocar a dificuldade.
- Atualizados o catálogo e o cache do aplicativo para v4.24.


## V4.23 — Jogo da Velha revisado
- Atualizado Jogo da Velha para v1.3.
- Corrigido o temporizador da IA ao reiniciar ou trocar o modo, impedindo jogadas atrasadas na rodada seguinte.
- Adicionados controle opcional de áudio, sequência de vitórias e melhor sequência salvas no navegador.
- Melhorada a validação dos placares salvos e adicionada proteção caso o armazenamento local esteja indisponível.
- Atualizados o catálogo e o cache do aplicativo para v4.23.


## V4.22 — Batalha Naval revisada
- Atualizado Batalha Naval para v1.4.
- Corrigido o disparo atrasado da IA após reiniciar a partida; temporizadores são cancelados e a IA valida o estado atual antes de jogar.
- Evitadas casas-alvo repetidas na estratégia de perseguição da IA e adicionada mensagem quando um navio é afundado.
- Adicionados controle opcional de som, contador de tiros, vitórias persistentes e recorde de menor quantidade de tiros.
- Atualizados o catálogo e o cache do aplicativo para v4.22.


## V4.21 — Ritmo Neon revisado
- Atualizado Ritmo Neon para v1.3.
- Corrigida a proporção do campo musical em telas menores, mantendo a escala do desenho.
- Adicionados pausa e retomada, inclusive pausa automática ao sair da aba, sem consumir o tempo da partida.
- Adicionados indicadores de precisão, acertos, erros e recorde persistente no navegador.
- Corrigida a contabilização de notas perdidas e limitado o surgimento das notas para que todas possam ser alcançadas antes do fim do desafio.
- Encerramento apresenta o resumo da partida e permite reiniciar com os contadores zerados.
- Corrigida a retomada do áudio após suspensão do navegador e evitada repetição de notas por tecla pressionada.
- Atualizados o catálogo e o cache do aplicativo para v4.21.


## V4.20 — Clássicos Arcade revisado
- Atualizado o motor Clássicos Arcade para v1.15, com correções nos jogos Dominó, Paciência, Pinball e Travessia Maluca.
- Dominó: corrigida a sequência de passes sem jogadas, com encerramento por bloqueio e cancelamento da jogada atrasada ao iniciar outra partida.
- Paciência: vitórias passam a ser registradas de forma persistente e o melhor resultado passa a exibir o menor número de movimentos.
- Pinball: impedido o relançamento da bola enquanto ela está em movimento; corrigido o contato contínuo nas palhetas e liberados os comandos quando a janela perde foco.
- Travessia Maluca: o sapinho retorna à base após ocupar uma chegada; a pontuação final, incluindo bônus, é salva no recorde.
- Atualizados a versão do catálogo e o cache do aplicativo para v4.20.


## V4.19 — Arena de Bombas revisada
- Atualizado Arena de Bombas para v1.2 e padronizada a versão no título e na interface.
- Corrigido o movimento dos robôs para que não atravessem bombas.
- Corrigido o dano repetido: colisões e explosões agora respeitam um curto período de proteção após perder vida.
- Explosões que atingem inimigos agora também contabilizam pontos.
- Atualizado o cache do aplicativo para v4.19.


## V4.18 — Labirinto Fantasma revisado
- Atualizado o Labirinto Fantasma para v1.1: agora a saída aparece após coletar todas as esferas e a vitória só é concluída ao alcançá-la.
- Corrigida a colisão com fantasmas para impedir perda de várias vidas no mesmo instante.
- Adicionado breve período de proteção após perder uma vida, com indicação visual intermitente.
- Ajustados os pontos de surgimento dos fantasmas para evitar que ocupem a casa da saída.
- Atualizado o cache do aplicativo para v4.18; progresso e recorde local existentes foram preservados.


## V4.17 — Primeira rodada de revisão individual dos jogos
- Voo Desafiador atualizado para v1.1: corrigida a identificação de novo recorde (empates não são mais anunciados como recorde novo), melhorados os efeitos de pontuação e cenário, ajustada a área de toque e impedida a repetição involuntária do comando de teclado.
- Padronizada a versão exibida no título e na interface do Voo Desafiador.
- Atualizado o cache do aplicativo para v4.17.


## V4.16 — Destaque, continuar jogando e ranking pessoal
- Adicionada seção de jogo em destaque com atalho direto para jogar.
- Criada área Continuar jogando com os últimos jogos do perfil ativo.
- Criado ranking pessoal dos cinco jogos mais abertos, com contagem de partidas e acesso rápido.
- As três novas áreas podem ser reordenadas ou ocultadas na personalização da página inicial.
- Atualizado o cache do aplicativo e a referência de versão do service worker.
- Preservados perfis, favoritos, históricos, conquistas, filtros, backups, preferências e os 47 jogos do catálogo.

# Histórico de alterações — Jogos do Jhon

## V4.15 — Navegação, catálogo e experiência inicial
- Corrigido o registro repetido dos eventos de rolagem e do botão Voltar ao topo: agora são registrados uma única vez, fora da renderização das categorias.
- Categorias no celular agora formam uma faixa horizontal deslizável, com encaixe por cartão e melhor aproveitamento da largura.
- Adicionada ordenação persistente: recomendados, mais jogados, acessados recentemente, A–Z e menos jogados.
- Ajustada a apresentação de filtros, barra de ferramentas, recomendações e cabeçalho do catálogo em telas pequenas.
- Mantidos os perfis, favoritos, histórico, conquistas, filtros existentes, backup, preferências e links dos jogos.
