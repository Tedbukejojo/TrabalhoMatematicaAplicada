# Matemática Aplicada — Jogo Educacional

Jogo educacional em HTML5 que reúne conteúdos de **Matrizes**, **Geometria Analítica** e **Vetores/Transformações**.

**Desenvolvimento inicial:** Joice Rodrigues Generich  
**Repositório:** https://github.com/Tedbukejojo/TrabalhoMatematicaAplicada

## 🎯 Objetivo

Ensinar conceitos matemáticos de forma interativa, com teoria, exemplos resolvidos e desafios gamificados (tempo, vidas, pontuação e bônus por rapidez).

## 📚 Conteúdos

- **Matrizes:** definição, operações, multiplicação, transposta, determinantes (2×2 e 3×3), cofatores, sistemas lineares (Cramer e Gauss).
- **Geometria Analítica:** plano cartesiano, Δx/Δy e distância entre pontos (com demo interativo em Canvas).
- **Vetores:** produto vetorial, produto misto, combinação linear, LI/LD e transformações lineares (reflexão e rotação com demo em Canvas).

## 🛠️ Tecnologias

- HTML5 + CSS3 + JavaScript (ES Modules) — sem frameworks.
- Canvas 2D para as demos interativas.
- Testes executáveis em Node.js.

## 📁 Estrutura
.
├── index.html
├── assets/css/main.css
├── js/
│ ├── app.js — navegação e telas
│ ├── questions.js — banco de questões
│ ├── quiz.js — motor de quiz (prática e desafio)
│ └── learn.js — conteúdo teórico + demos Canvas
└── tests/test_math.mjs — validações automáticas


## ▶️ Como rodar localmente

Como o projeto usa **ES Modules**, é preciso servir por HTTP (o `file://` não funciona):

```bash
# 1. Instale o Node.js (https://nodejs.org/)

## 👩‍💻 Desenvolvedora
**Joice Rodrigues Generich**
- [LinkedIn](https://www.linkedin.com/in/joicegenerich/)
- [GitHub](https://github.com/Tedbukejojo/)

## 🔗 Projetos Relacionados
- [Repositório deste Projeto](https://github.com/Tedbukejojo/TrabalhoMatematicaAplicada)
- [Projeto Anterior (G10)](https://github.com/No-Country-simulation/G10-BRASIL-TEAM-21)