import { MODULES, getQuestionsByModule } from './questions.js';
import { startQuiz } from './quiz.js';
import {
    MATRIZES_CONTENT, GEOMETRIA_CONTENT, VETORES_CONTENT,
    initGeometryDemo, initVetoresDemo,
} from './learn.js';

const app = document.getElementById('app');

const state = {
    screen: 'menu',
    learnModule: null,
    challengeModule: null,
};

function render() {
    switch (state.screen) {
        case 'menu':            return renderMenu();
        case 'about':           return renderAbout();
        case 'learn-menu':      return renderLearnMenu();
        case 'learn':           return renderLearn();
        case 'challenge-setup': return renderChallengeSetup();
        case 'challenge':       return renderChallenge();
        case 'results':         return renderResults();
    }
}

// ---------- TELA: MENU ----------
function renderMenu() {
    app.innerHTML = `
    <header class="hero">
      <div class="subtitle">Jogo Educacional</div>
      <h1>Matemática Aplicada</h1>
      <p class="lead">Matrizes, Geometria Analítica e Vetores — teoria, exemplos e desafios interativos.</p>
    </header>

    <div class="grid cols-2">
      <div class="card interactive" id="card-learn">
        <span class="card-icon">📖</span>
        <div class="card-title">Modo Aprendizado</div>
        <div class="card-desc">Teoria, exemplos resolvidos e demos interativas. Sem pressão de tempo.</div>
      </div>
      <div class="card interactive" id="card-challenge">
        <span class="card-icon">🎯</span>
        <div class="card-title">Modo Desafio</div>
        <div class="card-desc">Quiz com tempo, vidas, pontuação e bônus por rapidez.</div>
      </div>
    </div>

    <div class="btn-row center mt-4">
      <button class="btn ghost small" id="btn-about">Sobre o projeto</button>
    </div>

    <!-- NOVO: Créditos no rodapé -->
    <div class="text-center mt-4" style="font-size: 0.85rem; color: var(--muted); margin-top: 40px;">
      Desenvolvido por <strong>Joice Rodrigues Generich</strong> <br>
      <a href="https://www.linkedin.com/in/joicegenerich/" target="_blank" style="color: var(--blue); text-decoration: none; margin: 0 8px;">LinkedIn</a> | 
      <a href="https://github.com/Tedbukejojo/" target="_blank" style="color: var(--blue); text-decoration: none; margin: 0 8px;">GitHub</a>
    </div>
  `;
    document.getElementById('card-learn').onclick = () => { state.screen = 'learn-menu'; render(); };
    document.getElementById('card-challenge').onclick = () => { state.screen = 'challenge-setup'; render(); };
    document.getElementById('btn-about').onclick = () => { state.screen = 'about'; render(); };
}

// ---------- TELA: SOBRE ----------
function renderAbout() {
    app.innerHTML = `
    <h1>Sobre o projeto</h1>
    <p>Este jogo reúne conteúdos de Matemática Aplicada em uma experiência interativa:</p>
    <ul style="margin: 12px 0 12px 20px; color: var(--muted); line-height: 1.8;">
      <li><strong>Matrizes</strong> — operações, determinantes, sistemas lineares.</li>
      <li><strong>Geometria Analítica</strong> — plano cartesiano e distância entre pontos.</li>
      <li><strong>Vetores</strong> — produto vetorial, produto misto, combinação linear, LI/LD e transformações.</li>
    </ul>

    <h3 style="margin-top: 24px; color: var(--yellow);">Desenvolvimento e Créditos</h3>
    <p>Projeto acadêmico idealizado e desenvolvido inicialmente por <strong>Joice Rodrigues Generich</strong>.</p>
    
    <div class="card mt-2" style="padding: 16px; background: var(--surface);">
      <p style="margin-bottom: 12px;">🔗 <strong>Links do projeto e da desenvolvedora:</strong></p>
      <ul style="margin: 0 0 0 20px; color: var(--muted); line-height: 1.8;">
        <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/joicegenerich/" target="_blank" style="color: var(--blue);">linkedin.com/in/joicegenerich/</a></li>
        <li><strong>GitHub Perfil:</strong> <a href="https://github.com/Tedbukejojo/" target="_blank" style="color: var(--blue);">github.com/Tedbukejojo</a></li>
        <li><strong>Repositório deste jogo:</strong> <a href="https://github.com/Tedbukejojo/TrabalhoMatematicaAplicada" target="_blank" style="color: var(--blue);">TrabalhoMatematicaAplicada</a></li>
        <li><strong>Projeto anterior (referência):</strong> <a href="https://github.com/No-Country-simulation/G10-BRASIL-TEAM-21" target="_blank" style="color: var(--blue);">G10-BRASIL-TEAM-21</a></li>
      </ul>
    </div>

    <div class="btn-row mt-4">
      <button class="btn ghost" id="back">← Voltar ao menu</button>
    </div>
  `;
    document.getElementById('back').onclick = () => { state.screen = 'menu'; render(); };
}

// ---------- TELA: MENU DE APRENDIZADO ----------
function renderLearnMenu() {
    app.innerHTML = `
    <h1>📖 Modo Aprendizado</h1>
    <p>Escolha o conteúdo para estudar.</p>
    <div class="grid cols-3 mt-2">
      <div class="card interactive" data-m="matrizes">
        <span class="card-icon">🧮</span>
        <div class="card-title">Matrizes</div>
        <div class="card-desc">Definições, operações, determinantes e sistemas lineares.</div>
      </div>
      <div class="card interactive" data-m="geometria">
        <span class="card-icon">📐</span>
        <div class="card-title">Geometria Analítica</div>
        <div class="card-desc">Plano cartesiano e distância entre pontos.</div>
      </div>
      <div class="card interactive" data-m="vetores">
        <span class="card-icon">🧭</span>
        <div class="card-title">Vetores e Transformações</div>
        <div class="card-desc">Produto vetorial, misto, LI/LD e reflexões/rotações.</div>
      </div>
    </div>
    <div class="btn-row">
      <button class="btn ghost" id="back">← Voltar</button>
    </div>
  `;
    app.querySelectorAll('[data-m]').forEach(el => {
        el.onclick = () => { state.learnModule = el.dataset.m; state.screen = 'learn'; render(); };
    });
    document.getElementById('back').onclick = () => { state.screen = 'menu'; render(); };
}

// ---------- TELA: APRENDIZADO ----------
function renderLearn() {
    let content = '';
    if (state.learnModule === 'matrizes') content = MATRIZES_CONTENT;
    else if (state.learnModule === 'geometria') content = GEOMETRIA_CONTENT;
    else if (state.learnModule === 'vetores') content = VETORES_CONTENT;

    app.innerHTML = `
    ${content}
    <div class="btn-row mt-4">
      <button class="btn ghost" id="back">← Voltar aos módulos</button>
      <button class="btn" id="practice">Praticar este conteúdo →</button>
    </div>
  `;

    if (state.learnModule === 'geometria') initGeometryDemo();
    if (state.learnModule === 'vetores') initVetoresDemo();

    document.getElementById('back').onclick = () => { state.screen = 'learn-menu'; render(); };
    document.getElementById('practice').onclick = () => {
        const qs = getQuestionsByModule(state.learnModule);
        startPractice(qs);
    };
}

function startPractice(qs) {
    app.innerHTML = `<h2>Prática livre — sem tempo</h2>`;
    const wrap = document.createElement('div');
    app.appendChild(wrap);
    const back = document.createElement('div');
    back.className = 'btn-row';
    back.innerHTML = `<button class="btn ghost" id="back">← Sair da prática</button>`;
    app.appendChild(back);

    startQuiz(wrap, qs, { mode: 'practice' }, (res) => {
        renderResults(res, { mode: 'practice' });
    });

    document.getElementById('back').onclick = () => { state.screen = 'menu'; render(); };
}

// ---------- TELA: SETUP DO DESAFIO ----------
function renderChallengeSetup() {
    app.innerHTML = `
    <h1>🎯 Modo Desafio</h1>
    <p>Escolha o conteúdo do desafio. Cada questão tem 30 segundos, 3 vidas e bônus por rapidez.</p>
    <div class="grid cols-2 mt-2">
      ${Object.entries(MODULES).map(([key, m]) => `
        <div class="card interactive" data-m="${key}">
          <span class="card-icon">${m.icon}</span>
          <div class="card-title">${m.label}</div>
          <div class="card-desc">${m.questions.length} questões</div>
        </div>
      `).join('')}
      <div class="card interactive" data-m="misto" style="grid-column: 1 / -1;">
        <span class="card-icon">🌐</span>
        <div class="card-title">Desafio Misto</div>
        <div class="card-desc">Todos os conteúdos combinados.</div>
      </div>
    </div>
    <div class="btn-row">
      <button class="btn ghost" id="back">← Voltar</button>
    </div>
  `;
    app.querySelectorAll('[data-m]').forEach(el => {
        el.onclick = () => { state.challengeModule = el.dataset.m; state.screen = 'challenge'; render(); };
    });
    document.getElementById('back').onclick = () => { state.screen = 'menu'; render(); };
}

// ---------- TELA: DESAFIO ATIVO ----------
function renderChallenge() {
    app.innerHTML = '';
    const qs = getQuestionsByModule(state.challengeModule);
    if (!qs.length) return renderMenu();

    startQuiz(app, qs, {
        mode: 'challenge',
        timePerQuestion: 30,
        lives: 3,
    }, (res) => {
        renderResults(res, { mode: 'challenge' });
    });
}

// ---------- TELA: RESULTADOS ----------
function renderResults(res, opts = {}) {
    const total = res.total || 0;
    const pct = total ? Math.round((res.correct / total) * 100) : 0;
    const isChallenge = opts.mode === 'challenge';
    const gameOver = isChallenge && res.livesLeft <= 0;

    app.innerHTML = `
    <div class="results-card">
      <h1>${gameOver ? '💀 Fim de jogo' : (isChallenge ? '🏁 Desafio concluído!' : '✨ Prática concluída!')}</h1>
      <p>${gameOver ? 'Suas vidas acabaram.' : 'Bom trabalho!'}</p>
      <div class="final-score">${res.score}</div>
      <div class="results-stats">
        <div class="stat"><div class="value">${res.correct}</div><div class="label">Acertos</div></div>
        <div class="stat"><div class="value">${res.wrong}</div><div class="label">Erros</div></div>
        <div class="stat"><div class="value">${res.timeouts || 0}</div><div class="label">Sem resposta</div></div>
        <div class="stat"><div class="value">${pct}%</div><div class="label">Aproveitamento</div></div>
      </div>
      <div class="btn-row center">
        <button class="btn" id="again">🔁 Jogar novamente</button>
        <button class="btn ghost" id="home">← Menu principal</button>
      </div>
    </div>
  `;
    document.getElementById('again').onclick = () => {
        state.screen = isChallenge ? 'challenge' : 'learn';
        render();
    };
    document.getElementById('home').onclick = () => { state.screen = 'menu'; render(); };
}

// ---------- INÍCIO ----------
render();