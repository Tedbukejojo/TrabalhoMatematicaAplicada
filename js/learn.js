// Conteúdo do Modo Aprendizado (Matrizes, Geometria, Vetores) + demos em canvas.

const section = (title, body) => `
  <div class="theory-section">
    <h3>${title}</h3>
    ${body}
  </div>
`;

const formula = (txt) => `<div class="formula">${txt}</div>`;
const example = (txt) => `<div class="example">${txt}</div>`;

// ---------- MATRIZES ----------
export const MATRIZES_CONTENT = `
  <h2>🧮 Matrizes</h2>
  <p>Uma matriz é uma tabela retangular de números organizada em linhas e colunas. A ordem <em>m×n</em> indica <strong>m linhas</strong> e <strong>n colunas</strong>.</p>

  ${section('1. Definição e notação',
    `<p>Cada elemento é denotado por <code>aᵢⱼ</code>, onde <strong>i</strong> é a linha e <strong>j</strong> é a coluna.</p>
    ${formula('A = [aᵢⱼ]<sub>m×n</sub>')}
    ${example('<strong>Exemplo:</strong> A = [[2,3],[1,4]] é uma matriz 2×2. O elemento a₂₁ = 1 (linha 2, coluna 1).')}`)}

  ${section('2. Operações básicas',
    `<p><strong>Soma e subtração:</strong> só podem ser feitas entre matrizes de mesma ordem. Cada elemento é somado/subtraído com o correspondente.</p>
    ${formula('(A ± B)ᵢⱼ = aᵢⱼ ± bᵢⱼ')}
    ${example('<strong>Exemplo:</strong> [[2,3],[1,4]] + [[1,0],[2,5]] = [[3,3],[3,9]].')}
    <p class="mt-2"><strong>Multiplicação por escalar:</strong> cada elemento é multiplicado pelo número k.</p>
    ${formula('(k·A)ᵢⱼ = k · aᵢⱼ')}
    ${example('<strong>Exemplo:</strong> 3·[[1,2],[3,4]] = [[3,6],[9,12]].')}`)}

  ${section('3. Multiplicação de matrizes',
    `<p>Para calcular A·B é preciso que o nº de colunas de A seja igual ao nº de linhas de B. Regra: <em>(m×n)·(n×p) = m×p</em>.</p>
    ${formula('(A·B)ᵢⱼ = Σₖ aᵢₖ · bₖⱼ')}
    ${example('<strong>Exemplo:</strong> [[1,2],[3,4]]·[[5,6],[7,8]] = [[1·5+2·7, 1·6+2·8],[3·5+4·7, 3·6+4·8]] = [[19,22],[43,50]].')}`)}

  ${section('4. Transposta',
    `<p>A transposta Aᵀ é obtida trocando as linhas pelas colunas de A.</p>
    ${formula('(Aᵀ)ᵢⱼ = aⱼᵢ')}
    ${example('<strong>Exemplo:</strong> A = [[1,2,3],[4,5,6]] (2×3) → Aᵀ = [[1,4],[2,5],[3,6]] (3×2).')}`)}

  ${section('5. Determinantes',
    `<p><strong>Matriz 2×2:</strong> det = ad − bc.</p>
    ${formula('det([[a,b],[c,d]]) = ad − bc')}
    ${example('<strong>Exemplo:</strong> det([[3,1],[2,4]]) = 3·4 − 1·2 = 10.')}
    <p class="mt-2"><strong>Matriz 3×3 (Regra de Sarrus):</strong></p>
    ${formula('det(A) = (a·e·i + b·f·g + c·d·h) − (c·e·g + a·f·h + b·d·i)')}
    ${example('<strong>Exemplo:</strong> [[1,2,3],[4,5,6],[7,8,10]] → det = (50+84+96) − (105+48+80) = −3.')}`)}

  ${section('6. Método dos cofatores (Laplace)',
    `<p>Expande o determinante em cofatores de uma linha ou coluna:</p>
    ${formula('det(A) = Σ aᵢⱼ · (−1)^(i+j) · Mᵢⱼ')}
    <p>onde <em>Mᵢⱼ</em> é o determinante da matriz obtida removendo a linha i e a coluna j.</p>`)}

  ${section('7. Sistemas lineares',
    `<p><strong>Regra de Cramer:</strong> quando det(D) ≠ 0, cada incógnita é dada por:</p>
    ${formula('xᵢ = det(Dᵢ) / det(D)')}
    <p>onde <em>Dᵢ</em> é a matriz D com a coluna i substituída pelo vetor de termos independentes.</p>
    ${example('<strong>Exemplo:</strong> {2x+3y=8; x−y=−1} → da 2ª: x = y − 1. Substituindo: 2(y−1)+3y = 8 → y = 2, x = 1.')}
    <p class="mt-2"><strong>Escalonamento de Gauss:</strong> operações elementares transformam o sistema em triangular superior; depois, substituição retroativa.</p>`)}
`;

// ---------- GEOMETRIA ----------
export const GEOMETRIA_CONTENT = `
  <h2>📐 Geometria Analítica — Distância entre Pontos</h2>
  <p>O plano cartesiano permite localizar qualquer ponto por duas coordenadas: <strong>(x, y)</strong>.</p>

  ${section('1. Plano cartesiano',
    `<p>O eixo horizontal é o <strong>eixo x</strong> (abscissas); o vertical é o <strong>eixo y</strong> (ordenadas). A origem é o ponto (0,0).</p>
    <p>Cada ponto é identificado como um par ordenado P(x, y).</p>`)}

  ${section('2. Δx e Δy',
    `<p>Ao ir de A(x₁, y₁) até B(x₂, y₂), a variação horizontal é <em>Δx = x₂ − x₁</em> e a vertical é <em>Δy = y₂ − y₁</em>.</p>
    ${example('<strong>Exemplo:</strong> A(2,5) → B(7,3): Δx = 5, Δy = −2.')}`)}

  ${section('3. Fórmula da distância',
    `<p>Pelo Teorema de Pitágoras aplicado ao triângulo formado por Δx e Δy:</p>
    ${formula('d(A,B) = √( (x₂−x₁)² + (y₂−y₁)² )')}
    ${example('<strong>Exemplo:</strong> A(0,0) e B(3,4) → d = √(9+16) = √25 = 5.')}`)}

  ${section('4. Explore o plano',
    `<p>Ajuste os pontos abaixo e veja a fórmula aplicada em tempo real.</p>
    <div class="canvas-wrap"><canvas id="geoCanvas" width="640" height="400"></canvas></div>
    <div class="canvas-controls">
      <label>Ax: <input type="range" id="ax" min="-5" max="5" value="1"></label>
      <label>Ay: <input type="range" id="ay" min="-5" max="5" value="1"></label>
      <label>Bx: <input type="range" id="bx" min="-5" max="5" value="4"></label>
      <label>By: <input type="range" id="by" min="-5" max="5" value="5"></label>
    </div>
    <div class="example mt-2" id="geoReadout"></div>`)}
`;

// ---------- VETORES ----------
export const VETORES_CONTENT = `
  <h2>🧭 Vetores e Transformações</h2>

  ${section('1. Produto vetorial',
    `<p>O produto vetorial u×v gera um <strong>vetor perpendicular</strong> a u e v.</p>
    ${formula('u×v = (y₁z₂ − z₁y₂, −(x₁z₂ − z₁x₂), x₁y₂ − y₁x₂)')}
    <p>Atenção ao <strong>sinal negativo</strong> da componente j.</p>
    ${example('<strong>Exemplo:</strong> u=(2,−1,3), v=(1,4,−2) → u×v = (−10, 7, 9).')}
    <p class="mt-2">A área do paralelogramo é o módulo |u×v|; a do triângulo é metade.</p>
    ${formula('Área = |u×v| = √(a² + b² + c²)')}`)}

  ${section('2. Produto misto',
    `<p>O produto misto (u,v,w) é o determinante 3×3 das coordenadas dos vetores.</p>
    ${formula('(u,v,w) = det([[x₁,y₁,z₁],[x₂,y₂,z₂],[x₃,y₃,z₃]])')}
    <p>Se for zero, os vetores são <strong>coplanares (LD)</strong>. O volume do paralelepípedo é |(u,v,w)|.</p>
    ${example('<strong>Exemplo:</strong> u=(2,1,0), v=(1,3,1), w=(0,2,4) → V = |24−8| = 16.')}`)}

  ${section('3. Combinação linear',
    `<p>Dizemos que v é combinação linear de v₁, v₂, …, vₙ se existem escalares a, b, …, tais que:</p>
    ${formula('v = a·v₁ + b·v₂ + … + c·vₙ')}
    <p>Basta igualar coordenada por coordenada e resolver o sistema linear. Se o sistema tiver solução, é combinação.</p>
    ${example('<strong>Exemplo:</strong> v=(8,3) com v₁=(1,3), v₂=(2,−1) → a=2, b=3. Verificação: 2(1,3)+3(2,−1)=(8,3) ✓.')}`)}

  ${section('4. Dependência linear (LI / LD)',
    `<p>Para vetores no R³, montamos a matriz quadrada e calculamos o determinante.</p>
    ${formula('det ≠ 0 → LI    |    det = 0 → LD')}
    <p><strong>Regras rápidas:</strong> vetor nulo sempre forma conjunto LD; vetores múltiplos são LD; 3 vetores no R³ são LI quando não estão no mesmo plano.</p>
    ${example('<strong>Exemplo:</strong> u=(1,0,2), v=(2,−1,1), w=(4,1,5) → det = 6 ≠ 0 → LI.')}`)}

  ${section('5. Transformações lineares',
    `<p>Toda transformação linear leva a origem na origem. As principais regras:</p>
    ${formula('Reflexão em x: (x,y) → (x,−y)\nReflexão em y: (x,y) → (−x,y)\nRotação 90° anti-horária: (x,y) → (−y,x)\nRotação 90° horária:    (x,y) → (y,−x)')}
    <div class="canvas-wrap"><canvas id="trCanvas" width="640" height="400"></canvas></div>
    <div class="canvas-controls">
      <button class="btn small ghost" id="btnReset">Original</button>
      <button class="btn small ghost" id="btnRefX">Refletir em x</button>
      <button class="btn small ghost" id="btnRefY">Refletir em y</button>
      <button class="btn small ghost" id="btnRotL">Rotacionar 90° ↺</button>
      <button class="btn small ghost" id="btnRotR">Rotacionar 90° ↻</button>
    </div>`)}
`;

// ---------- HELPERS DE CANVAS ----------
function getCtx(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    // Se o CSS já alterou a largura, mantemos a proporção via attribute
    const w = canvas.width;
    const h = canvas.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, w, h };
}

function drawPlane(ctx, w, h, range = 6, step = 1) {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h) / (2 * range) * 0.85;

    ctx.fillStyle = '#0a0d12';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#1c2233';
    ctx.lineWidth = 1;
    for (let i = -range; i <= range; i += step) {
        const x = cx + i * scale;
        const y = cy + i * scale;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    ctx.strokeStyle = '#4f8ef7';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, h); ctx.lineTo(cx, 0); ctx.stroke();

    return { cx, cy, scale };
}

const toCv = (x, y, cx, cy, scale) => [cx + x * scale, cy - y * scale];

// ---------- DEMO GEOMETRIA ----------
export function initGeometryDemo() {
    const canvas = document.getElementById('geoCanvas');
    if (!canvas) return;
    const { ctx, w, h } = getCtx(canvas);
    const readout = document.getElementById('geoReadout');
    const inAx = document.getElementById('ax');
    const inAy = document.getElementById('ay');
    const inBx = document.getElementById('bx');
    const inBy = document.getElementById('by');

    function draw() {
        const A = [+inAx.value, +inAy.value];
        const B = [+inBx.value, +inBy.value];
        const { cx, cy, scale } = drawPlane(ctx, w, h, 6);

        const [Ax, Ay] = toCv(A[0], A[1], cx, cy, scale);
        const [Bx, By] = toCv(B[0], B[1], cx, cy, scale);
        const [Mx, My] = toCv(B[0], A[1], cx, cy, scale); // canto do triângulo retângulo

        // Δx
        ctx.strokeStyle = '#f7c34f';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Mx, My); ctx.stroke();
        // Δy
        ctx.strokeStyle = '#5df7b0';
        ctx.beginPath(); ctx.moveTo(Mx, My); ctx.lineTo(Bx, By); ctx.stroke();
        ctx.setLineDash([]);

        // Distância
        ctx.strokeStyle = '#4f8ef7';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Bx, By); ctx.stroke();

        // Pontos
        [[Ax, Ay, 'A', '#f7c34f'], [Bx, By, 'B', '#f75f5f']].forEach(([x, y, lbl, color]) => {
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.arc(x, y, 6, 0, 2 * Math.PI); ctx.fill();
            ctx.fillStyle = '#e8eaf2';
            ctx.font = 'bold 14px sans-serif';
            ctx.fillText(lbl, x + 10, y - 10);
        });

        const dx = B[0] - A[0];
        const dy = B[1] - A[1];
        const d = Math.sqrt(dx * dx + dy * dy);

        if (readout) {
            readout.innerHTML = `
        <strong>Pontos:</strong> A(${A[0]}, ${A[1]}) e B(${B[0]}, ${B[1]})<br>
        <strong>Δx = ${dx}</strong> &nbsp;|&nbsp; <strong>Δy = ${dy}</strong><br>
        <strong>d = √(${dx}² + ${dy}²) = √${dx*dx+dy*dy} = ${d.toFixed(2)}</strong>
      `;
        }
    }

    [inAx, inAy, inBx, inBy].forEach(inp => inp.addEventListener('input', draw));
    draw();
}

// ---------- DEMO VETORES / TRANSFORMAÇÕES ----------
export function initVetoresDemo() {
    const canvas = document.getElementById('trCanvas');
    if (!canvas) return;
    const { ctx, w, h } = getCtx(canvas);

    // Triângulo no 1º quadrante
    let pts = [[1, 1], [4, 1], [1, 3]];

    const apply = {
        refX: ([x, y]) => [x, -y],
        refY: ([x, y]) => [-x, y],
        rotL: ([x, y]) => [-y, x],
        rotR: ([x, y]) => [y, -x],
    };

    function draw() {
        const { cx, cy, scale } = drawPlane(ctx, w, h, 6);

        // Polígono
        ctx.strokeStyle = '#4f8ef7';
        ctx.fillStyle = 'rgba(79,142,247,0.15)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        pts.forEach(([x, y], i) => {
            const [px, py] = toCv(x, y, cx, cy, scale);
            i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Vértices
        pts.forEach(([x, y]) => {
            const [px, py] = toCv(x, y, cx, cy, scale);
            ctx.fillStyle = '#f7c34f';
            ctx.beginPath(); ctx.arc(px, py, 5, 0, 2 * Math.PI); ctx.fill();
            ctx.fillStyle = '#e8eaf2';
            ctx.font = '12px monospace';
            ctx.fillText(`(${x},${y})`, px + 8, py - 8);
        });
    }

    document.getElementById('btnReset').onclick = () => { pts = [[1, 1], [4, 1], [1, 3]]; draw(); };
    document.getElementById('btnRefX').onclick = () => { pts = pts.map(apply.refX); draw(); };
    document.getElementById('btnRefY').onclick = () => { pts = pts.map(apply.refY); draw(); };
    document.getElementById('btnRotL').onclick = () => { pts = pts.map(apply.rotL); draw(); };
    document.getElementById('btnRotR').onclick = () => { pts = pts.map(apply.rotR); draw(); };

    draw();
}