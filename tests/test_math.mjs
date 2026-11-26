// Testes automáticos — executar com: node tests/test_math.mjs
import {
    MATRIZES, GEOMETRIA, VETORES,
} from '../js/questions.js';

let failures = 0;
const check = (name, condition, detail = '') => {
    if (condition) {
        console.log(`✅ ${name}`);
    } else {
        console.log(`❌ ${name} ${detail}`);
        failures++;
    }
};

// ---------- Fórmulas utilitárias ----------
const det2 = (a, b, c, d) => a * d - b * c;
const det3 = (m) => {
    const [[a, b, c], [d, e, f], [g, h, i]] = m;
    return a*(e*i - f*h) - b*(d*i - f*g) + c*(d*h - e*g);
};
const dist = (A, B) => Math.hypot(B[0]-A[0], B[1]-A[1]);
const cross = (u, v) => [
    u[1]*v[2] - u[2]*v[1],
    -(u[0]*v[2] - u[2]*v[0]),
    u[0]*v[1] - u[1]*v[0],
];
const mixed = (u, v, w) => det3([u, v, w]);
const rot90L = ([x, y]) => [-y, x];
const rot90R = ([x, y]) => [y, -x];

// ---------- Geometria ----------
check('geo01 distância (0,0)-(3,4) = 5',
    Math.abs(dist([0,0],[3,4]) - 5) < 1e-9);
check('geo02 distância (1,1)-(4,5) = 5',
    Math.abs(dist([1,1],[4,5]) - 5) < 1e-9);
check('geo03 distância (-2,3)-(2,-1) = 4√2',
    Math.abs(dist([-2,3],[2,-1]) - 4*Math.SQRT2) < 1e-9);
check('geo05 |y| = 12 quando d=13 e x=5',
    Math.abs(Math.sqrt(13**2 - 5**2) - 12) < 1e-9);

// ---------- Matrizes ----------
check('mat07 det [[3,1],[2,4]] = 10',
    det2(3,1,2,4) === 10);
check('mat08 det 3x3 = -3',
    det3([[1,2,3],[4,5,6],[7,8,10]]) === -3);

// ---------- Vetores ----------
check('vet01 LI/LD: det = 6',
    det3([[1,0,2],[2,-1,1],[4,1,5]]) === 6);
check('vet02 combinação: (8,3) = 2(1,3)+3(2,-1)',
    (2*1 + 3*2 === 8) && (2*3 + 3*-1 === 3));
check('vet03 combinação: (4,3,5) = (1,1,0)+2(0,1,1)+3(1,0,1)',
    (1+2*0+3*1 === 4) && (1+2*1+3*0 === 3) && (0+2*1+3*1 === 5));
check('vet04 produto vetorial = (-10,7,9)',
    JSON.stringify(cross([2,-1,3],[1,4,-2])) === JSON.stringify([-10,7,9]));
check('vet05 área √230',
    Math.abs(Math.hypot(-10,7,9) - Math.sqrt(230)) < 1e-9);
check('vet06 produto misto = 16',
    mixed([2,1,0],[1,3,1],[0,2,4]) === 16);
check('vet10 rotação 90° anti de (3,5) = (-5,3)',
    JSON.stringify(rot90L([3,5])) === JSON.stringify([-5,3]));
check('vet11 rotação 90° horária de (4,-2) = (-2,-4)',
    JSON.stringify(rot90R([4,-2])) === JSON.stringify([-2,-4]));
check('vet15 produto misto nulo (coplanares)',
    mixed([1,1,0],[1,0,1],[2,1,1]) === 0);

// ---------- Consistência do banco ----------
const ALL = [...MATRIZES, ...GEOMETRIA, ...VETORES];
check('Todas as questões têm 4 alternativas', ALL.every(q => q.options.length === 4));
check('Todas as questões têm "correct" entre 0 e 3', ALL.every(q => q.correct >= 0 && q.correct <= 3));
check('Todas as questões têm explicação', ALL.every(q => typeof q.explanation === 'string' && q.explanation.length > 10));
check('IDs únicos', new Set(ALL.map(q => q.id)).size === ALL.length);

console.log('');
if (failures > 0) {
    console.error(`❌ ${failures} teste(s) falharam.`);
    process.exit(1);
} else {
    console.log(`✅ Todos os ${ALL.length} itens validados e fórmulas conferidas.`);
}