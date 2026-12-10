// 1. SIMULADOR DE INTERÉS COMPUESTO
const inicialEl = document.getElementById('inicial');
const aporteEl = document.getElementById('aporte');
const mesesEl = document.getElementById('meses');

function actualizarSimulador() {
  const P = Number(inicialEl.value);
  const PMT = Number(aporteEl.value);
  const n = Number(mesesEl.value);
  const r = 0.085 / 12;

  const futuroInicial = P * Math.pow(1 + r, n);
  const futuroAportes = PMT * ((Math.pow(1 + r, n) - 1) / r);
  const total = futuroInicial + futuroAportes;

  const capitalTotal = P + (PMT * n);
  const rendimiento = Math.max(0, total - capitalTotal);

  document.getElementById('lbl-inicial').textContent = `$${P.toLocaleString()}`;
  document.getElementById('lbl-aporte').textContent = `$${PMT.toLocaleString()}`;
  document.getElementById('lbl-meses').textContent = `${n} meses`;

  document.getElementById('total-final').textContent = `$${Math.round(total).toLocaleString()}`;
  document.getElementById('val-capital').textContent = `$${capitalTotal.toLocaleString()}`;
  document.getElementById('val-interes').textContent = `+$${Math.round(rendimiento).toLocaleString()}`;

  const pctCap = total > 0 ? (capitalTotal / total) * 100 : 100;
  document.getElementById('bar-cap').style.width = `${pctCap}%`;
  document.getElementById('bar-int').style.width = `${100 - pctCap}%`;
}

[inicialEl, aporteEl, mesesEl].forEach(input => {
  input.addEventListener('input', actualizarSimulador);
});

actualizarSimulador();

// 2. DASHBOARD DE METAS INTERACTIVAS
const metas = [
  { id: 1, titulo: 'Fondo de Emergencia', actual: 2400, objetivo: 3000 },
  { id: 2, titulo: 'Viaje Internacional', actual: 950, objetivo: 2000 },
  { id: 3, titulo: 'Equipo de Trabajo', actual: 600, objetivo: 1500 }
];

const goalsGrid = document.getElementById('goals-grid');

function renderMetas() {
  goalsGrid.innerHTML = metas.map(m => {
    const pct = Math.min(100, Math.round((m.actual / m.objetivo) * 100));
    const completada = m.actual >= m.objetivo;

    return `
      <article class="goal-card">
        <div class="goal-top">
          <h3>${m.titulo}</h3>
          <span class="goal-pct">${pct}%</span>
        </div>
        <p class="goal-amounts">$${m.actual.toLocaleString()} de $${m.objetivo.toLocaleString()}</p>
        <div class="goal-bar">
          <div class="goal-fill" style="width: ${pct}%"></div>
        </div>
        <button class="btn btn-secondary btn-sm" ${completada ? 'disabled' : ''} onclick="abonarMeta(${m.id})">
          ${completada ? '¡Meta alcanzada!' : '+ Abonar $150'}
        </button>
      </article>
    `;
  }).join('');
}

window.abonarMeta = (id) => {
  const meta = metas.find(m => m.id === id);
  if (!meta || meta.actual >= meta.objetivo) return;
  meta.actual = Math.min(meta.objetivo, meta.actual + 150);
  renderMetas();
};

renderMetas();