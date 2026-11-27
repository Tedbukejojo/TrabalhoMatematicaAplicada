// Motor de quiz reutilizável.
// mode = 'practice'  → sem tempo, feedback sempre visível, tentar novamente.
// mode = 'challenge' → com tempo, vidas, bônus por rapidez.

export function startQuiz(container, questions, options, onFinish) {
    const mode            = options.mode || 'challenge';
    const timePerQuestion = options.timePerQuestion || 30;
    const initialLives    = options.lives || 3;

    const state = {
        index: 0,
        score: 0,
        correct: 0,
        wrong: 0,
        timeouts: 0,
        lives: initialLives,
        answers: [],
        timeLeft: 0,
        interval: null,
    };

    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // Ordena por dificuldade crescente (progressão)
    const sorted = [...questions].sort((a, b) => a.difficulty - b.difficulty);
    const byDiff = {};
    sorted.forEach(q => { (byDiff[q.difficulty] ||= []).push(q); });

    // Embaralha as questões (mantendo a progressão) E embaralha as alternativas
    const ordered = Object.keys(byDiff).sort()
        .flatMap(d => shuffle(byDiff[d]))
        .map(q => {
            // 1. Descobre qual é o texto da resposta correta
            const correctText = q.options[q.correct];

            // 2. Cria uma cópia do array de opções e embaralha
            const shuffledOpts = shuffle([...q.options]);

            // 3. Retorna a questão com as opções embaralhadas e o novo índice correto
            return {
                ...q,
                options: shuffledOpts,
                correct: shuffledOpts.indexOf(correctText) // Encontra a nova posição (0, 1, 2 ou 3)
            };
        });

    function renderQuestion() {
        clearInterval(state.interval);
        const q = ordered[state.index];
        const isChallenge = mode === 'challenge';

        container.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-header">
          <div>Questão ${state.index + 1} / ${ordered.length}</div>
          ${isChallenge ? `<div class="lives">${'❤️'.repeat(state.lives)}${'🖤'.repeat(Math.max(0, initialLives - state.lives))}</div>` : ''}
          <div class="score">⭐ ${state.score}</div>
        </div>
        ${isChallenge ? `<div class="timer-bar"><div class="fill" id="timerFill"></div></div>` : ''}

        <div class="question">
          <div class="q-tags">
            <span class="tag">${q.category}</span>
            <span class="tag">${'⭐'.repeat(q.difficulty)}</span>
          </div>
          <div class="q-text">${q.question}</div>
          <div class="options" id="options"></div>
          <div id="feedbackArea"></div>
        </div>
      </div>
    `;

        const optsContainer = container.querySelector('#options');
        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option';
            btn.textContent = `${String.fromCharCode(65 + i)}) ${opt}`;
            btn.addEventListener('click', () => handleAnswer(i, btn));
            optsContainer.appendChild(btn);
        });

        if (isChallenge) {
            state.timeLeft = timePerQuestion;
            updateTimerBar();
            state.interval = setInterval(() => {
                state.timeLeft -= 0.1;
                if (state.timeLeft <= 0) {
                    clearInterval(state.interval);
                    handleTimeout();
                } else {
                    updateTimerBar();
                }
            }, 100);
        }
    }

    function updateTimerBar() {
        const fill = container.querySelector('#timerFill');
        if (!fill) return;
        fill.style.width = Math.max(0, (state.timeLeft / timePerQuestion) * 100) + '%';
    }

    function handleTimeout() {
        state.timeouts++;
        state.answers.push({ id: ordered[state.index].id, correct: false, timeout: true });
        if (mode === 'challenge') state.lives--;
        const q = ordered[state.index];
        disableOptions();
        showFeedback(false, q, '⏱️ Tempo esgotado!');
        if (mode === 'challenge') nextAfterFeedback();
    }

    function handleAnswer(selected) {
        clearInterval(state.interval);
        const q = ordered[state.index];
        const isCorrect = selected === q.correct;
        disableOptions(selected, q.correct);

        if (isCorrect) {
            state.correct++;
            let points = 100;
            if (mode === 'challenge') {
                const speedBonus = Math.round((state.timeLeft / timePerQuestion) * 50);
                points += speedBonus;
            }
            points = Math.round(points * (1 + (q.difficulty - 1) * 0.25));
            state.score += points;
            state.answers.push({ id: q.id, correct: true, points });
            showFeedback(true, q, `✅ Correto! +${points} pontos`);
        } else {
            state.wrong++;
            if (mode === 'challenge') state.lives--;
            state.answers.push({ id: q.id, correct: false });
            showFeedback(false, q, '❌ Resposta incorreta.');
        }

        const scoreEl = container.querySelector('.score');
        if (scoreEl) scoreEl.textContent = `⭐ ${state.score}`;

        if (mode === 'challenge') {
            const livesEl = container.querySelector('.lives');
            if (livesEl) livesEl.textContent = '❤️'.repeat(Math.max(0, state.lives)) + '🖤'.repeat(Math.max(0, initialLives - state.lives));
            nextAfterFeedback();
        } else {
            // Modo prática: adicionar botão de próxima
            const fb = container.querySelector('#feedbackArea');
            const btn = document.createElement('button');
            btn.className = 'btn mt-2';
            btn.textContent = state.index + 1 >= ordered.length ? 'Ver resumo →' : 'Próxima questão →';
            btn.onclick = () => advance();
            fb.appendChild(btn);
        }
    }

    function nextAfterFeedback() {
        setTimeout(() => {
            if (state.lives <= 0) return finish();
            advance();
        }, 1400);
    }

    function advance() {
        state.index++;
        if (state.index >= ordered.length) return finish();
        renderQuestion();
    }

    function disableOptions(selected, correctIdx) {
        const opts = container.querySelectorAll('.option');
        opts.forEach((btn, i) => {
            btn.disabled = true;
            if (i === correctIdx) btn.classList.add('correct');
            else if (i === selected && i !== correctIdx) btn.classList.add('wrong');
        });
    }

    function showFeedback(ok, q, headline) {
        const fb = container.querySelector('#feedbackArea');
        fb.innerHTML = `
      <div class="feedback ${ok ? 'ok' : 'fail'}">
        <div class="headline">${headline}</div>
        <div>${q.explanation}</div>
      </div>
    `;
    }

    function finish() {
        clearInterval(state.interval);
        onFinish({
            mode,
            score: state.score,
            correct: state.correct,
            wrong: state.wrong,
            timeouts: state.timeouts,
            total: ordered.length,
            livesLeft: state.lives,
            answers: state.answers,
        });
    }

    renderQuestion();
}