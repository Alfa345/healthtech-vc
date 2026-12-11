const validPages = ['home', 'beliefs', 'cv', 'memos', 'blog', 'sourcing', 'coffee'];
let activeMemoId = 'annette';
let activeCat = 'all';
let coffeeState = { format: '☕ In-Person Coffee in Paris (15–20 min)', topic: 'Healthcare VC Analyst Role / Internship' };

// ---------- 1. THEME SYSTEM (System / Light / Dark) ----------
function setTheme(mode) {
  let resolved = mode;
  if (mode === 'system') {
    resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', resolved);
  localStorage.setItem('theme-pref', mode);

  document.querySelectorAll('.theme-opt').forEach(btn => {
    const active = btn.dataset.themeOpt === mode;
    btn.classList.toggle('font-bold', active);
    btn.style.color = active ? 'var(--text-primary)' : 'var(--text-muted)';
  });
}

function initTheme() {
  const saved = localStorage.getItem('theme-pref') || 'light'; // Default Gallery White
  setTheme(saved);
}

// ---------- 2. GENERATIVE BIO-LATTICE CANVAS (Isomorphic Labs Vibe) ----------
function initLatticeCanvas() {
  const canvas = document.getElementById('bio-lattice');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [], mouse = { x: -999, y: -999 };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = rect.width;
    h = canvas.height = rect.height;
    const count = Math.min(34, Math.floor((w * h) / 22000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 1.2
    }));
  }

  canvas.parentElement.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const dotCol = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(9,9,11,0.22)';
    const lineCol = isDark ? 'rgba(255,255,255,' : 'rgba(9,9,11,';

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 140) {
        a.x += (a.x - mouse.x) * 0.004;
        a.y += (a.y - mouse.y) * 0.004;
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = dotCol;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 145) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `${lineCol}${(1 - dist / 145) * 0.12})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ---------- 3. COMMAND PALETTE (⌘K) ----------
function openCmd() {
  const el = document.getElementById('cmd-palette');
  el.classList.remove('hidden');
  el.classList.add('flex');
  const inp = document.getElementById('cmd-input');
  inp.value = '';
  filterCmd();
  setTimeout(() => inp.focus(), 40);
}
function closeCmd() {
  const el = document.getElementById('cmd-palette');
  el.classList.add('hidden');
  el.classList.remove('flex');
}
function filterCmd() {
  const q = document.getElementById('cmd-input').value.toLowerCase();
  document.querySelectorAll('.cmd-item').forEach(item => {
    item.style.display = item.innerText.toLowerCase().includes(q) ? 'flex' : 'none';
  });
}
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCmd();
  } else if (e.key === 'Escape') {
    closeCmd();
  }
});

// ---------- 4. FUND PERSONALIZATION & DEEP ROUTER ----------
function initFundPersonalization() {
  const fund = new URLSearchParams(window.location.search).get('fund');
  if (!fund) return;
  const banner = document.getElementById('fund-banner');
  document.getElementById('fund-name-target').textContent = fund;
  banner.classList.remove('hidden');
  banner.classList.add('flex');
}

function navigateTo(route, pushHash = true) {
  const [pageRaw, sub] = route.split('/');
  const pageId = validPages.includes(pageRaw) ? pageRaw : 'home';

  document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.nav === pageId;
    btn.style.color = active ? 'var(--text-primary)' : 'var(--text-secondary)';
    btn.classList.toggle('underline', active);
    btn.classList.toggle('underline-offset-8', active);
  });

  if (pageId === 'memos' && sub && PORTFOLIO_DATA.memos[sub]) renderMemo(sub);
  if (pageId === 'blog' && sub && PORTFOLIO_DATA.dispatches[sub]) openBlogPost(sub, false);
  else if (pageId === 'blog' && !sub) closeBlogPost(false);

  if (pushHash) window.location.hash = route;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initRoute() {
  const hash = window.location.hash.replace('#', '');
  navigateTo(hash || 'home', false);
}
window.addEventListener('hashchange', initRoute);
function toggleMobileMenu() { document.getElementById('mobile-menu').classList.toggle('hidden'); }

// ---------- 5. TOAST, COPY, PRINT ----------
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.remove('hidden'); t.classList.add('flex');
  setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 2500);
}
function copyEmail() { navigator.clipboard.writeText(PORTFOLIO_DATA.email); showToast('Email copied to clipboard'); }
function copyDirectLink(hashPath) {
  navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${hashPath}`);
  showToast('Direct link copied');
}
function printElement(id) {
  document.getElementById('print-container').innerHTML = document.getElementById(id).innerHTML;
  window.print();
}

// ---------- 6. RENDERERS (MEMOS, BLOG, MARKET MAP, SOURCING) ----------
function renderMemoTabs() {
  document.getElementById('memo-tabs').innerHTML = Object.values(PORTFOLIO_DATA.memos).map(m => `
    <button onclick="navigateTo('memos/${m.id}')"
      class="px-4 py-2 text-xs font-mono transition border ${m.id === activeMemoId ? 'btn-primary border-transparent font-bold' : 'surface text-sec hover:opacity-80'}">
      ${m.tabLabel}
    </button>
  `).join('');
}

function renderMemo(id) {
  activeMemoId = id;
  renderMemoTabs();
  const m = PORTFOLIO_DATA.memos[id];
  document.getElementById('memo-container').innerHTML = `
    <header class="border-b pb-8 space-y-4 hairline">
      <div class="flex flex-wrap items-center justify-between gap-2 eyebrow">
        <span>Mock IC Memo · ${m.tag}</span>
        <span class="text-acc font-semibold">${m.verdict}</span>
      </div>
      <h2 class="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">${m.title}</h2>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-mono">
        ${m.meta.map(item => `<div class="p-3 subtle"><span class="text-mut block text-[10px] uppercase">${item.label}</span>${item.val}</div>`).join('')}
      </div>
    </header>

    ${m.sections.map(s => `
      <section class="space-y-3 text-sm text-sec leading-relaxed">
        <h3 class="text-base font-bold" style="color: var(--text-primary);">${s.heading}</h3>
        ${s.body}
      </section>
    `).join('')}

    <section class="space-y-3 text-sm text-sec">
      <h3 class="text-base font-bold" style="color: var(--text-primary);">05. Bottom-Up Market Size (TAM / SAM / SOM)</h3>
      <div class="grid sm:grid-cols-3 gap-4">
        ${m.market.map(k => `
          <div class="p-4 subtle">
            <div class="text-[10px] font-mono text-mut uppercase">${k.label}</div>
            <div class="text-xl font-bold mt-1" style="color: var(--text-primary);">${k.val}</div>
            <p class="text-xs mt-1.5 leading-relaxed">${k.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="space-y-3 text-sm text-sec">
      <h3 class="text-base font-bold" style="color: var(--text-primary);">06. Competitive Landscape</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="border-b font-mono text-mut hairline">
              <th class="py-2.5 pr-4">Player</th><th class="py-2.5 pr-4">Geo</th><th class="py-2.5 pr-4">Model</th><th class="py-2.5">Differentiation</th>
            </tr>
          </thead>
          <tbody class="divide-y hairline">
            ${m.comps.map(c => `
              <tr>
                <td class="py-3 pr-4 font-bold ${c.highlight ? 'text-acc' : ''}" style="${c.highlight ? '' : 'color: var(--text-primary);'}">${c.name}</td>
                <td class="py-3 pr-4">${c.geo}</td>
                <td class="py-3 pr-4">${c.model}</td>
                <td class="py-3">${c.diff}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="space-y-2.5 text-sm text-sec p-6 border hairline bg-acc-soft">
      <h3 class="text-xs font-mono text-acc uppercase tracking-widest font-bold">07. Key Risks & Diligence Verdict</h3>
      <ul class="list-disc pl-5 space-y-1.5 text-xs leading-relaxed">
        ${m.verdictItems.map(i => `<li>${i}</li>`).join('')}
      </ul>
    </section>
  `;
}

function renderDispatchesList() {
  document.getElementById('blog-list-view').innerHTML = Object.entries(PORTFOLIO_DATA.dispatches).map(([id, d]) => `
    <article onclick="navigateTo('blog/${id}')" class="cursor-pointer group py-7 border-b hairline grid md:grid-cols-12 gap-4 items-baseline hover:opacity-80 transition">
      <div class="md:col-span-2 font-mono text-xs text-mut">${d.num} / ${d.tag.split('·')[0]}</div>
      <div class="md:col-span-7 space-y-1.5">
        <h3 class="text-xl font-bold tracking-tight group-hover:underline underline-offset-4">${d.title}</h3>
        <p class="text-xs text-sec">${d.summary}</p>
      </div>
      <div class="md:col-span-3 md:text-right font-mono text-xs text-acc">Read Essay →</div>
    </article>
  `).join('');
}

function openBlogPost(id, updateHash = true) {
  const post = PORTFOLIO_DATA.dispatches[id];
  if (!post) return;
  document.getElementById('blog-list-view').classList.add('hidden');
  document.getElementById('blog-reader-view').classList.remove('hidden');
  document.getElementById('blog-reader-content').innerHTML = `
    <div class="flex items-center justify-between gap-3">
      <span class="eyebrow">${post.tag}</span>
      <button onclick="copyDirectLink('blog/${id}')" class="text-xs font-mono px-2.5 py-1 subtle hover:opacity-80">🔗 Share</button>
    </div>
    <h2 class="text-2xl sm:text-4xl font-bold tracking-tight leading-tight" style="color: var(--text-primary);">${post.title}</h2>
    <div class="space-y-4 pt-2">${post.html}</div>
  `;
  if (updateHash) window.location.hash = `blog/${id}`;
}

function closeBlogPost(updateHash = true) {
  document.getElementById('blog-reader-view').classList.add('hidden');
  document.getElementById('blog-list-view').classList.remove('hidden');
  if (updateHash) window.location.hash = 'blog';
}

function renderMarketMap() {
  document.getElementById('market-map-grid').innerHTML = PORTFOLIO_DATA.marketMap.map(item => `
    <div class="map-card p-5 surface" data-cat="${item.cat}">
      <div class="flex justify-between text-[10px] font-mono text-mut uppercase"><span>${item.tag}</span><span class="text-acc">${item.stage}</span></div>
      <div class="font-bold text-base mt-2">${item.name}</div>
      <p class="text-xs text-sec mt-1.5 leading-relaxed">${item.desc}</p>
    </div>
  `).join('');
}

function setMapCat(cat, btn) {
  activeCat = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.className = 'filter-btn px-3 py-1.5 text-xs font-mono subtle text-sec transition';
  });
  btn.className = 'filter-btn px-3 py-1.5 text-xs font-mono btn-primary font-bold transition';
  filterMap();
}

function filterMap() {
  const q = document.getElementById('map-search').value.toLowerCase();
  document.querySelectorAll('.map-card').forEach(c => {
    const ok = (activeCat === 'all' || c.dataset.cat === activeCat) && c.innerText.toLowerCase().includes(q);
    c.style.display = ok ? 'block' : 'none';
  });
}

function renderSourcing() {
  document.getElementById('sourcing-list').innerHTML = PORTFOLIO_DATA.sourcing.map(s => `
    <div class="py-10 border-b hairline grid lg:grid-cols-12 gap-8">
      <div class="lg:col-span-2 font-mono text-3xl font-light text-mut">${s.num}</div>
      <div class="lg:col-span-6 space-y-3">
        <div class="eyebrow">${s.badge} · ${s.loc}</div>
        <h2 class="text-2xl font-bold tracking-tight">${s.name}</h2>
        <p class="text-sm text-sec leading-relaxed"><strong>Product:</strong> ${s.what}</p>
        <p class="text-sm text-sec leading-relaxed"><strong>Why Now:</strong> ${s.whyNow}</p>
      </div>
      <div class="lg:col-span-4 p-6 surface space-y-3 flex flex-col justify-between">
        <div>
          <div class="eyebrow">Target Fund Match</div>
          <div class="text-lg font-bold mt-1.5 text-acc">${s.fund}</div>
          <p class="text-xs text-sec mt-2 leading-relaxed">${s.rationale}</p>
        </div>
        <div class="text-[11px] font-mono text-mut border-t pt-3 hairline">Diligence Q1: ${s.q1}</div>
      </div>
    </div>
  `).join('');
}

// ---------- 7. SCORECARD & UNIT ECONOMICS ----------
const presets = {
  annette: { w1: 17, w2: 18, w3: 17, w4: 13, w5: 14, name: "Annette (GLP-1 Companion)" },
  encarta: { w1: 16, w2: 18, w3: 19, w4: 19, w5: 14, name: "En Carta Diagnostics" },
  oteo:    { w1: 18, w2: 19, w3: 22, w4: 12, w5: 12, name: "OTEO Care (HTNM)" },
  trap:    { w1: 7,  w2: 9,  w3: 8,  w4: 15, w5: 6,  name: "Hospital Pilot Trap" }
};
function loadPreset(k) {
  const p = presets[k];
  ['w1','w2','w3','w4','w5'].forEach(f => document.getElementById('s-' + f).value = p[f]);
  document.getElementById('preset-title').textContent = p.name;
  updateScorecard(true);
}
function updateScorecard(fromPreset = false) {
  if (!fromPreset) document.getElementById('preset-title').textContent = "Custom Evaluation";
  const w1 = +document.getElementById('s-w1').value, w2 = +document.getElementById('s-w2').value,
        w3 = +document.getElementById('s-w3').value, w4 = +document.getElementById('s-w4').value,
        w5 = +document.getElementById('s-w5').value;
  document.getElementById('val-w1').textContent = `${w1}/20`;
  document.getElementById('val-w2').textContent = `${w2}/20`;
  document.getElementById('val-w3').textContent = `${w3}/25`;
  document.getElementById('val-w4').textContent = `${w4}/20`;
  document.getElementById('val-w5').textContent = `${w5}/15`;
  const total = w1 + w2 + w3 + w4 + w5;
  document.getElementById('total-score').textContent = total;

  const badge = document.getElementById('verdict-badge'), sum = document.getElementById('verdict-summary');
  if (total >= 78) {
    badge.textContent = "Strong Conviction";
    badge.className = "px-3 py-1 text-xs font-mono border border-emerald-600/30 bg-acc-soft text-acc";
    sum.textContent = "High alignment across clinical workflow, regulatory path, and payer economics. Advance to Partner IC.";
  } else if (total >= 58) {
    badge.textContent = "Conditional";
    badge.className = "px-3 py-1 text-xs font-mono border hairline subtle text-sec";
    sum.textContent = "Promising asset with 1–2 structural bottlenecks (procurement inertia or payer clarity).";
  } else {
    badge.textContent = "Pass / Pilot Trap";
    badge.className = "px-3 py-1 text-xs font-mono border border-rose-500/40 text-rose-500";
    sum.textContent = "High risk of unpaid pilot purgatory: severe clinician friction, unclear payer, or prolonged MDR timelines.";
  }

  const ratios = [
    { s: w1/20, m: "Workflow Friction: Audit clicks added to MD/nurse routine and EHR API readiness." },
    { s: w2/20, m: "Regulatory Drag: Audit MDR Class IIa/IIb notified-body queue or FDA 510(k) timeline." },
    { s: w3/25, m: "Payer Risk: Test willingness-to-pay outside temporary public innovation grants." },
    { s: w4/20, m: "Defensibility: Evaluate IP moat vs. wrapper risk against incumbent EHR/MedTech vendors." },
    { s: w5/15, m: "Distribution: Audit CAC payback across fragmented European hospital buyers." }
  ].sort((a,b) => a.s - b.s);
  document.getElementById('verdict-flag').textContent = ratios[0].m;
}

function updateUnitEcon() {
  const acv = +document.getElementById('ue-acv').value, gm = +document.getElementById('ue-gm').value / 100,
        churn = +document.getElementById('ue-churn').value / 100, cac = +document.getElementById('ue-cac').value,
        clients = +document.getElementById('ue-clients').value;
  const monthlyRev = acv / 12, ltv = (monthlyRev * gm) / Math.max(churn, 0.005);
  document.getElementById('out-ltv').textContent = `€${Math.round(ltv).toLocaleString()}`;
  document.getElementById('out-ratio').textContent = `${(ltv / Math.max(cac, 1)).toFixed(1)}x`;
  document.getElementById('out-payback').textContent = `${(cac / Math.max(monthlyRev * gm, 1)).toFixed(1)} mo`;
  document.getElementById('out-som').textContent = `€${((acv * clients) / 1e6).toFixed(1)}M`;
}

// ---------- 8. COFFEE FORM (SERVERLESS /API/COFFEE) ----------
function selectCoffeeOption(type, val, btn) {
  coffeeState[type] = val;
  const cls = type === 'format' ? '.coffee-format' : '.coffee-topic';
  document.querySelectorAll(cls).forEach(b => {
    b.classList.remove('border-emerald-600', 'bg-acc-soft');
    b.classList.add('subtle');
  });
  btn.classList.remove('subtle');
  btn.classList.add('border-emerald-600', 'bg-acc-soft');
}
function buildCoffeeMessage() {
  const name = document.getElementById('c-name').value || '[Your Name / Fund]';
  const time = document.getElementById('c-time').value;
  const note = document.getElementById('c-note').value;
  return `Hi Ruben,\n\nI saw your HealthTech VC portfolio and would love to connect for a ${coffeeState.format}.\n\n• Topic: ${coffeeState.topic}\n• Preferred Window: ${time}\n${note ? '• Note: ' + note + '\n' : ''}\nBest,\n${name}`;
}
async function submitCoffeeForm(e) {
  e.preventDefault();
  const email = document.getElementById('c-email').value;
  const name = document.getElementById('c-name').value || 'Visitor';
  const msg = buildCoffeeMessage();
  const btn = document.getElementById('coffee-submit-btn');
  btn.textContent = 'Sending...'; btn.disabled = true;

  try {
    const res = await fetch('/api/coffee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, topic: coffeeState.topic, message: msg })
    });
    if (res.ok) {
      document.getElementById('coffee-success').classList.remove('hidden');
      showToast('Invite sent straight to Ruben!');
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (data.fallback) {
      window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(`Coffee / Intro — ${coffeeState.topic}`)}&body=${encodeURIComponent(msg)}`;
      showToast('Opening your email client');
      return;
    }
    throw new Error();
  } catch {
    navigator.clipboard.writeText(msg);
    showToast('Invite copied! Paste in LinkedIn.');
  } finally {
    btn.textContent = 'Send Coffee Request →'; btn.disabled = false;
  }
}
function copyCoffeeDM() { navigator.clipboard.writeText(buildCoffeeMessage()); showToast('Invite copied! Ready for LinkedIn.'); }

// ---------- BOOTSTRAP ----------
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLatticeCanvas();
  initFundPersonalization();
  document.getElementById('cv-email').textContent = PORTFOLIO_DATA.email;
  renderMemo('annette');
  renderDispatchesList();
  renderMarketMap();
  renderSourcing();
  updateScorecard(true);
  updateUnitEcon();
  initRoute();
});