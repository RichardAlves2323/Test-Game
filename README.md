
# Test Game

Este repositório é um projeto pequeno de jogo em desenvolvimento, criado com o objetivo principal de aprender conceitos práticos de desenvolvimento de jogos com TypeScript e React.

O projeto implementa um player controlável, inimigos que perseguem o jogador, um sistema básico de física/colisão e uma mecânica simples de ataque (espada). Também há um sistema de spawn que mantém no máximo 5 inimigos na tela.

Ferramentas e principais dependências
- Node.js + npm (ou pnpm/yarn) — gerenciador de pacotes e runtime
- Vite — bundler e servidor de desenvolvimento rápido
- TypeScript — tipagem estática
- React — biblioteca de UI usada para montar o canvas e o loop do jogo

Você pode checar as versões no `package.json` do projeto.

Como rodar localmente

1. Instale dependências (na pasta do projeto):

```bash
npm install
```

2. Rode o servidor de desenvolvimento (Vite):

```bash
npm run dev
```

3. Abra o navegador no endereço mostrado pelo Vite (por padrão: http://localhost:5173)

Controles
- Setas do teclado: mover o player
- Espaço: executar ataque com espada (ataque horizontal à direita do player)

Notas sobre arquitetura e pontos de aprendizado
- Entidades: há classes para `Entity`, `Player`, `Enemy` e `Sword`. A ideia é manter comportamento comum em `Entity` e estender em subclasses.
- Sistema de física: `PhysicsSystem` faz detecções AABB (retângulos) e aplica eventos de colisão (por exemplo, espada que acerta inimigo chama `takeDamage`).
- Loop de jogo: dentro do componente React o jogo mantém um array `entities` — cada frame chamamos `update()` e `draw()` em todas as entidades.
- Spawn de inimigos: há um sistema simples que cria novos inimigos aleatoriamente nas bordas do canvas até o máximo definido.

