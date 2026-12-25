# Call dos amigos

Projeto original do **Hugo Luciano** — um clonezinho lite do Discord pra
conversar com os amigos sem trava de região, gastando o mínimo de memória e
internet sem perder qualidade.

**Site:** https://herrz08.github.io/Call-dos-amigos/

## O que faz

- Sala por link: quem tem o link com o código entra, sem cadastro.
- Voz, câmera (frente/trás no celular) e transmissão de tela com som.
- Chat da sala, ensordecer, configurações de microfone/câmera/saída,
  volume do mic, cancelamento de eco/ruído e ganho automático.
- Ligação WebRTC direto entre os aparelhos (ideal até 6 pessoas); se a rede
  de alguém bloquear o caminho direto, um retransmissor carrega a mídia já
  criptografada.
- Ao transmitir a tela com som, o microfone muta sozinho pra não dar eco
  (dá pra desmutar se precisar falar).

## Como usar

1. Abre o site, coloca teu nome e entra — uma sala é criada com um código.
2. Manda pros amigos o link terminando em `#sala=CODIGO`.
3. Todo mundo entra na mesma sala e já pode falar, ligar a câmera ou
   transmitir a tela (no PC, Brave/Chrome; no celular, voz e câmera
   funcionam, e a transmissão depende do navegador).

## Contribuir

Contribuições são bem-vindas via fork e pull request. O projeto é um único
`index.html`, sem framework e sem build — é só editar e abrir no navegador.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 Hugo Luciano.
