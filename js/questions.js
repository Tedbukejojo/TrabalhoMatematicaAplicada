// Banco de questões — todas as respostas validadas.
// Estrutura compatível com o motor de quiz (campo "correct" = índice).

export const MATRIZES = [
    { id:'mat01', category:'Definição', difficulty:1,
        question:'O que é uma matriz de ordem m×n?',
        options:['Uma tabela com m linhas e n colunas','Um número inteiro de m dígitos','Um vetor com m+n componentes','Uma função linear de m variáveis'],
        correct:0,
        explanation:'Uma matriz m×n é uma tabela retangular com m linhas e n colunas. Cada elemento aᵢⱼ está na linha i e coluna j.' },

    { id:'mat02', category:'Operações', difficulty:1,
        question:'Dadas A = [[2,3],[1,4]] e B = [[1,0],[2,5]], quanto vale A+B?',
        options:['[[3,3],[3,9]]','[[2,0],[2,20]]','[[3,3],[3,20]]','[[1,3],[1,1]]'],
        correct:0,
        explanation:'A soma é feita elemento por elemento: (2+1, 3+0 ; 1+2, 4+5) = (3,3 ; 3,9).' },

    { id:'mat03', category:'Operações', difficulty:1,
        question:'Se A = [[1,2],[3,4]] e k = 3, quanto vale k·A?',
        options:['[[3,6],[9,12]]','[[3,2],[3,4]]','[[4,5],[6,7]]','[[1,6],[9,4]]'],
        correct:0,
        explanation:'Multiplicação por escalar: cada elemento é multiplicado por k. 3·[[1,2],[3,4]] = [[3,6],[9,12]].' },

    { id:'mat04', category:'Multiplicação', difficulty:2,
        question:'Dadas A = [[1,2],[3,4]] e B = [[5,6],[7,8]], calcule A·B.',
        options:['[[19,22],[43,50]]','[[5,12],[21,32]]','[[6,8],[10,12]]','[[5,6],[7,8]]'],
        correct:0,
        explanation:'A·B: linha i de A × coluna j de B. (1·5+2·7, 1·6+2·8 ; 3·5+4·7, 3·6+4·8) = (19,22 ; 43,50).' },

    { id:'mat05', category:'Multiplicação', difficulty:2,
        question:'Se A é 2×3 e B é 3×2, qual é a ordem da matriz A·B?',
        options:['2×2','3×3','2×3','3×2'],
        correct:0,
        explanation:'Regra: (m×n)·(n×p) = m×p. Aqui (2×3)·(3×2) = 2×2. A multiplicação exige que o nº de colunas de A seja igual ao nº de linhas de B.' },

    { id:'mat06', category:'Transposta', difficulty:1,
        question:'Qual é a transposta de A = [[1,2,3],[4,5,6]]?',
        options:['[[1,4],[2,5],[3,6]]','[[6,5,4],[3,2,1]]','[[1,2,3],[4,5,6]]','[[1,2],[3,4],[5,6]]'],
        correct:0,
        explanation:'A transposta troca linhas por colunas: Aᵢⱼ = Aᵀⱼᵢ. A matriz 2×3 vira 3×2.' },

    { id:'mat07', category:'Determinantes', difficulty:1,
        question:'Qual é o determinante da matriz [[3,1],[2,4]]?',
        options:['10','14','5','12'],
        correct:0,
        explanation:'det = ad - bc = 3·4 - 1·2 = 12 - 2 = 10.' },

    { id:'mat08', category:'Determinantes', difficulty:3,
        question:'Usando a Regra de Sarrus, calcule o determinante de [[1,2,3],[4,5,6],[7,8,10]].',
        options:['-3','3','0','9'],
        correct:0,
        explanation:'Sarrus: (1·5·10 + 2·6·7 + 3·4·8) − (3·5·7 + 1·6·8 + 2·4·10) = (50+84+96) − (105+48+80) = 230 − 233 = −3.' },

    { id:'mat09', category:'Determinantes', difficulty:2,
        question:'Se o determinante de uma matriz quadrada é zero, o que podemos concluir?',
        options:['A matriz é singular (não tem inversa)','A matriz é a identidade','A matriz é simétrica','A matriz tem todos os elementos iguais'],
        correct:0,
        explanation:'det = 0 → matriz singular → não possui inversa. Suas linhas (ou colunas) são linearmente dependentes.' },

    { id:'mat10', category:'Sistemas lineares', difficulty:2,
        question:'Resolva o sistema: { 2x + 3y = 8 ; x − y = −1 }',
        options:['x=1, y=2','x=2, y=1','x=−1, y=2','x=3, y=−1'],
        correct:0,
        explanation:'Da 2ª: x = y − 1. Substituindo: 2(y−1) + 3y = 8 → 5y = 10 → y = 2, x = 1. Verificação: 2+6 = 8 ✓, 1−2 = −1 ✓.' },

    { id:'mat11', category:'Sistemas lineares', difficulty:3,
        question:'Na Regra de Cramer, o valor de cada incógnita é obtido por:',
        options:['xᵢ = det(Dᵢ)/det(D)','xᵢ = det(D)·det(Dᵢ)','xᵢ = det(Dᵢ) + det(D)','xᵢ = det(D)/det(Dᵢ)'],
        correct:0,
        explanation:'Cramer: xᵢ = det(Dᵢ)/det(D), onde Dᵢ é D com a coluna i substituída pelo termo independente. Requer det(D) ≠ 0.' },

    { id:'mat12', category:'Sistemas lineares', difficulty:2,
        question:'No escalonamento de Gauss, qual é o objetivo principal?',
        options:['Transformar a matriz em triangular superior via operações elementares','Calcular a transposta da matriz','Multiplicar a matriz por sua inversa','Somar todas as linhas entre si'],
        correct:0,
        explanation:'O escalonamento busca uma forma triangular superior, da qual as incógnitas são obtidas por substituição retroativa.' },
];

export const GEOMETRIA = [
    { id:'geo01', category:'Distância', difficulty:1,
        question:'Qual é a distância entre os pontos A(0,0) e B(3,4)?',
        options:['5','7','4','25'],
        correct:0,
        explanation:'d = √((3−0)² + (4−0)²) = √(9+16) = √25 = 5.' },

    { id:'geo02', category:'Distância', difficulty:1,
        question:'Qual é a distância entre A(1,1) e B(4,5)?',
        options:['5','3','7','4'],
        correct:0,
        explanation:'d = √((4−1)² + (5−1)²) = √(9+16) = √25 = 5.' },

    { id:'geo03', category:'Distância', difficulty:2,
        question:'Qual é a distância entre A(−2,3) e B(2,−1)?',
        options:['4√2 ≈ 5,66','4','8','2√2 ≈ 2,83'],
        correct:0,
        explanation:'d = √((2−(−2))² + (−1−3)²) = √(16+16) = √32 = 4√2 ≈ 5,66.' },

    { id:'geo04', category:'Diferenças', difficulty:1,
        question:'Para A(2,5) e B(7,3), quais são Δx e Δy?',
        options:['Δx=5, Δy=−2','Δx=−5, Δy=2','Δx=9, Δy=8','Δx=5, Δy=2'],
        correct:0,
        explanation:'Δx = x_B − x_A = 7 − 2 = 5. Δy = y_B − y_A = 3 − 5 = −2.' },

    { id:'geo05', category:'Distância', difficulty:2,
        question:'A distância de um ponto à origem é 13. Se a abscissa é 5, qual o valor absoluto da ordenada?',
        options:['12','8','18','10'],
        correct:0,
        explanation:'13² = 5² + y² → 169 = 25 + y² → y² = 144 → |y| = 12.' },

    { id:'geo06', category:'Fórmula', difficulty:1,
        question:'A fórmula da distância entre A(x₁,y₁) e B(x₂,y₂) é:',
        options:['d = √((x₂−x₁)² + (y₂−y₁)²)','d = (x₂−x₁) + (y₂−y₁)','d = √((x₂+x₁)² + (y₂+y₁)²)','d = |x₂−x₁|·|y₂−y₁|'],
        correct:0,
        explanation:'Vem do Teorema de Pitágoras: a distância é a hipotenusa do triângulo retângulo formado por Δx e Δy.' },

    { id:'geo07', category:'Distância', difficulty:2,
        question:'Para A(1,2) e B(4,6), a distância d(A,B) é igual a d(B,A)?',
        options:['Sim, a fórmula é simétrica','Não, aumenta ao inverter','Não, diminui ao inverter','Depende do quadrante'],
        correct:0,
        explanation:'Δx e Δy são elevados ao quadrado, então a ordem dos pontos não altera o resultado. d(A,B) = d(B,A).' },
];

export const VETORES = [
    { id:'vet01', category:'Dependência Linear', difficulty:2,
        question:'Os vetores u=(1,0,2), v=(2,−1,1) e w=(4,1,5) são LI ou LD?',
        options:['LI (det = 6 ≠ 0)','LD (det = 0)','Coplanares','Ortogonais'],
        correct:0,
        explanation:'Sarrus: (1·(−1)·5 + 0·1·4 + 2·2·1) − (2·(−1)·4 + 1·1·1 + 0·2·5) = (−5+0+4) − (−8+1+0) = −1 + 7 = 6. Como det ≠ 0, são LI.' },

    { id:'vet02', category:'Combinação Linear', difficulty:2,
        question:'Em R², com v₁=(1,3) e v₂=(2,−1), como escrever v=(8,3) como combinação linear?',
        options:['v = 2v₁ + 3v₂','v = 3v₁ + 2v₂','v = v₁ + 4v₂','v = 4v₁ + v₂'],
        correct:0,
        explanation:'Sistema a+2b=8, 3a−b=3. Da 2ª: b=3a−3. Substituindo: a+2(3a−3)=8 → 7a=14 → a=2, b=3. Verificação: 2(1,3)+3(2,−1)=(8,3) ✓.' },

    { id:'vet03', category:'Combinação Linear', difficulty:3,
        question:'Com v₁=(1,1,0), v₂=(0,1,1) e v₃=(1,0,1), escreva v=(4,3,5) como combinação linear.',
        options:['v = v₁ + 2v₂ + 3v₃','v = 3v₁ + 2v₂ + v₃','v = 2v₁ + 2v₂ + 2v₃','v = 4v₁ + v₂ + 0v₃'],
        correct:0,
        explanation:'Sistema: a+c=4, a+b=3, b+c=5. Somando: 2(a+b+c)=12 → a+b+c=6. Logo a=6−5=1, b=6−4=2, c=6−3=3.' },

    { id:'vet04', category:'Produto Vetorial', difficulty:2,
        question:'Dados u=(2,−1,3) e v=(1,4,−2), calcule u×v.',
        options:['(−10, 7, 9)','(10, −7, −9)','(−10, −7, 9)','(10, 7, 9)'],
        correct:0,
        explanation:'u×v = i[(−1)(−2)−3·4] − j[2(−2)−3·1] + k[2·4−(−1)·1] = i(2−12) − j(−4−3) + k(8+1) = −10i + 7j + 9k.' },

    { id:'vet05', category:'Produto Vetorial', difficulty:3,
        question:'Qual é a área do paralelogramo definido por u=(2,−1,3) e v=(1,4,−2)?',
        options:['√230 ≈ 15,17 u.a.','√100 = 10 u.a.','√300 ≈ 17,32 u.a.','25 u.a.'],
        correct:0,
        explanation:'Área = |u×v| = √((−10)² + 7² + 9²) = √(100+49+81) = √230 ≈ 15,17 u.a.' },

    { id:'vet06', category:'Produto Misto', difficulty:3,
        question:'Qual o volume do paralelepípedo com u=(2,1,0), v=(1,3,1) e w=(0,2,4)?',
        options:['16 u.v.','8 u.v.','24 u.v.','32 u.v.'],
        correct:0,
        explanation:'V = |(u,v,w)| = |det| = |24 − 8| = 16. Sarrus: (2·3·4 + 1·1·0 + 0·1·2) − (0·3·0 + 2·1·2 + 1·1·4) = 24 − 8 = 16.' },

    { id:'vet07', category:'Produto Misto', difficulty:3,
        question:'Se (u,v,w) = 0, o que concluímos sobre os vetores?',
        options:['São coplanares (LD)','Formam um cubo','São ortogonais entre si','São LI'],
        correct:0,
        explanation:'Produto misto nulo significa determinante nulo → vetores LD → estão no mesmo plano (coplanares).' },

    { id:'vet08', category:'Transformações', difficulty:1,
        question:'Aplicando reflexão em x sobre A(1,1), B(4,1), C(1,3), quais coordenadas resultam?',
        options:["A'(1,−1), B'(4,−1), C'(1,−3)","A'(−1,1), B'(−4,1), C'(−1,3)","A'(1,1), B'(4,1), C'(1,3)","A'(−1,−1), B'(−4,−1), C'(−1,−3)"],
        correct:0,
        explanation:'Reflexão no eixo x: (x,y)→(x,−y). Mantém x, inverte y.' },

    { id:'vet09', category:'Transformações', difficulty:1,
        question:'Aplicando reflexão em y sobre A(1,1), B(4,1), C(1,3), quais coordenadas resultam?',
        options:["A'(−1,1), B'(−4,1), C'(−1,3)","A'(1,−1), B'(4,−1), C'(1,−3)","A'(−1,−1), B'(−4,−1), C'(−1,−3)","A'(1,1), B'(4,1), C'(1,3)"],
        correct:0,
        explanation:'Reflexão no eixo y: (x,y)→(−x,y). Inverte x, mantém y.' },

    { id:'vet10', category:'Transformações', difficulty:2,
        question:'Qual é a imagem de (3,5) por rotação de 90° no sentido anti-horário?',
        options:['(−5, 3)','(5, −3)','(−3, 5)','(3, −5)'],
        correct:0,
        explanation:'Rotação 90° anti-horária: (x,y)→(−y,x). Logo (3,5)→(−5,3).' },

    { id:'vet11', category:'Transformações', difficulty:2,
        question:'Qual é a imagem de (4,−2) por rotação de 90° no sentido horário?',
        options:['(−2,−4)','(2,4)','(4,2)','(−4,2)'],
        correct:0,
        explanation:'Rotação 90° horária: (x,y)→(y,−x). Logo (4,−2)→(−2,−4).' },

    { id:'vet12', category:'Transformações', difficulty:3,
        question:'Composição: reflexão em y seguida de rotação 90° anti-horária sobre o ponto (2,3). Resultado?',
        options:['(−3,−2)','(3,2)','(−2,−3)','(2,3)'],
        correct:0,
        explanation:'Reflexão y: (2,3)→(−2,3). Rotação anti 90°: (−2,3)→(−3,−2).' },

    { id:'vet13', category:'Dependência Linear', difficulty:2,
        question:'Dois vetores são múltiplos um do outro (v = k·u). O que podemos afirmar?',
        options:['São LD (linearmente dependentes)','São LI','São ortogonais','Formam base do R³'],
        correct:0,
        explanation:'Vetores múltiplos são sempre LD, pois um é combinação linear do outro. Geometricamente são paralelos.' },

    { id:'vet14', category:'Produto Vetorial', difficulty:2,
        question:'Se u×v = 0 (vetor nulo), o que podemos concluir?',
        options:['u e v são paralelos (ou um é nulo)','u e v são ortogonais','u e v formam base do R³','A área do paralelogramo é máxima'],
        correct:0,
        explanation:'Produto vetorial nulo ↔ vetores paralelos ou um deles é o vetor nulo. A área |u×v| seria zero.' },

    { id:'vet15', category:'Produto Misto', difficulty:2,
        question:'Os vetores u=(1,1,0), v=(1,0,1) e w=(2,1,1) são coplanares?',
        options:['Sim, produto misto = 0','Não, produto misto = 2','Não, produto misto = −3','Sim, porque são ortogonais'],
        correct:0,
        explanation:'det = 1(0·1−1·1) − 1(1·1−1·2) + 0 = −1 + 1 + 0 = 0. Produto misto nulo → coplanares.' },
];

export const MODULES = {
    matrizes:  { label: 'Matrizes',                  icon: '🧮', questions: MATRIZES },
    geometria: { label: 'Geometria Analítica',       icon: '📐', questions: GEOMETRIA },
    vetores:   { label: 'Vetores e Transformações',  icon: '🧭', questions: VETORES   },
};

export function getAllQuestions() {
    return [...MATRIZES, ...GEOMETRIA, ...VETORES];
}

export function getQuestionsByModule(key) {
    if (key === 'misto') return getAllQuestions();
    return MODULES[key]?.questions || [];
}