# Assembleia

**Assembleia** é uma Progressive Web App (PWA) gratuita e em português criada para apoiar o crescimento espiritual em comunidade. Inspirada na dinâmica gamificada do Duolingo, reúne trilha de lições, leitura bíblica, quiz interativo, desafio *4 por 4* e diário de notas — tudo instalável diretamente no Android sem precisar de loja de aplicativos.

## Funcionalidades
- **Trilha de Lições (Gamificada):** Unidades com progresso, pontos de XP, corações e contagem de ofensiva diária (*streak*).
  - *Unidade 1:* Parábolas de Jesus
  - *Unidade 2:* Milagres de Jesus
- **Bíblia & Versículo do Dia:** Integração com a API gratuita [`bolls.life`](https://bolls.life/) (tradução **ARA** — Almeida Revista e Atualizada) para exibir o versículo do dia e carregar capítulos completos com seletor de livro e capítulo.
- **Desafio da Semana (4 por 4):** Minijogo de conexões bíblicas onde o utilizador agrupa 4 termos relacionados para ganhar XP extra.
- **Diário Espiritual & Pedidos de Oração:** Bloco de notas privado salvo localmente no dispositivo (`localStorage`), com opções para criar, editar e apagar notas, além de salvar reflexões diretamente da aba *Bíblia*.
- **PWA & Modo Offline:** Suporte a instalação no Chrome (Android) e cache dos ficheiros principais via Service Worker (`v3`).

## Como usar e instalar (Android)
1. Acede ao link do projeto: `https://yuminaelias.github.io/Assembleia/`
2. No **Chrome (Android)**, toca em **Instalar Assembleia no Telemóvel** (na aba *Grupo*) ou abre o menu do navegador (`⋮`) e escolhe **Instalar aplicativo**.
3. O ícone do **Assembleia** ficará no ecrã inicial como um aplicativo normal.

## Estrutura do Projeto
```text
Assembleia/
├── index.html          # Estrutura principal das abas e ecrãs
├── styles.css          # Estilos mobile-first (Trilha, Bíblia, Notas e 4 por 4)
├── app.js              # Lógica do app, Bolls.life API, quiz, 4x4 e localStorage
├── data.js             # Unidades, lições, perguntas, livros bíblicos e grupos 4x4
├── manifest.json       # Configuração da PWA e ícone SVG embutido
├── service-worker.js   # Cache offline (v3)
└── README.md           # Documentação do projeto
