// js/ranking.js

const KEYS = {
    practice: 'mat_rank_practice',
    challenge: 'mat_rank_challenge'
};

// Pega o ranking (top 5)
export function getRanking(mode) {
    const data = localStorage.getItem(KEYS[mode]);
    return data ? JSON.parse(data) : [];
}

// Salva uma nova pontuação
export function saveScore(mode, name, score, extra = '') {
    const ranking = getRanking(mode);

    // Cria o novo registro
    const newRecord = {
        name: name || 'Anônimo',
        score: score,
        extra: extra, // Pode ser "Acertos: 10/12" no modo aprendizado
        date: new Date().toLocaleDateString('pt-BR')
    };

    ranking.push(newRecord);

    // Ordena do maior para o menor
    ranking.sort((a, b) => b.score - a.score);

    // Mantém apenas os 5 melhores
    const top5 = ranking.slice(0, 5);

    localStorage.setItem(KEYS[mode], JSON.stringify(top5));
}