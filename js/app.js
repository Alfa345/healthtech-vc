const validPages = ['home', 'beliefs', 'cv', 'memos', 'blog', 'sourcing', 'coffee'];
let activeMemoId = 'annette';
let activeCat = 'all';
let coffeeState = { format: '☕ In-Person Coffee in Paris (15–20 min)', topic: 'Healthcare VC Analyst Role / Internship' };

// ---------- 1. FUND PERSONALIZATION (?fund=50 Partners Santé) ----------
function initFundPersonalization() {
  const params = new URLSearchParams(window.location.search);
  const fund = params.get('fund');
  if (!fund) return;
  const banner = document.getElementById('fund-banner');
  document.getElementById('fund-name-target').textContent = fund;
  banner.classList.remove('hidden');
  banner.classList.add('flex');
}

// ---------- 2. DEEP-LINK ROUTER (#memos/encarta, #blog/2, #cv) ----------
function navigateTo(route, pushHash = true) {
  const [pageRaw, sub] = route.split('/');
  const pageId = validPages.includes(pageRaw) ? pageRaw : 'home';

  document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.nav === pageId;
    btn.classList.toggle('bg-acc-soft', active);
    btn.classList.toggle('text-acc', active);
    btn.classList.toggle('text-sec', !active);
  });

  if (pageId === 'memos' && sub && PORTFOLIO_DATA.memos[sub]) {
    renderMemo(sub);
  }
  if (pageId === 'blog' && sub && PORTFOLIO_DATA.dispatches[sub]) {
    openBlogPost(sub, false);
  } else if (pageId === 'blog' && !sub) {
    closeBlogPost(false);
  }

  if (pushHash) window.location.hash = route;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initRoute() {
  const hash = window.location.hash.replace('#', '');
  navigateTo(hash || 'home', false);
}
window.addEventListener('hashchange', initRoute);

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

// ---------- 3. THEME & TOAST ----------
function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('theme-btn');
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  btn.textContent = next === 'dark' ? '☀️' : '🌙';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('flex');
  setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 2600);
}

function copyEmail() {
  navigator.clipboard.writeText(PORTFOLIO_DATA.email);
  showToast('Email copied to clipboard!');
}

function copyDirectLink(hashPath) {
  const url = `${window.location.origin}${window.location.pathname}#${hashPath}`;
  navigator.clipboard.writeText(url);
  showToast('Direct link copied! Ready to paste in DM.');
}

function printElement(elementId) {
  const container = document.getElementById('print-container');
  container.innerHTML = document.getElementById(elementId).innerHTML;
  window.print();
}

// ---------- 4. DYNAMIC MEMOS RENDERER ----------
function renderMemoTabs() {
  const wrap = document.getElementById('memo-tabs');
  wrap.innerHTML = Object.values(PORTFOLIO_DATA.memos).map(m => `
    <button onclick="navigateTo('memos/${m.id}')" data-memo-tab="${m.id}"
      class="memo-tab px-4 py-2.5 rounded-xl text-xs font-bold transition ${m.id === activeMemoId ? 'bg-emerald-500 text-black' : 'theme-card text-sec hover:border-emerald-400'}">
      ${m.tabLabel}
    </button>
  `).join('');
}

function renderMemo(id) {
  activeMemoId = id;
  renderMemoTabs();
  const m = PORTFOLIO_DATA.memos[id];
  const el = document.getElementById('memo-container');

  el.innerHTML = `
    <header class="border-b pb-6 space-y-3" style="border-color: var(--border-color);">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono ${m.accent} uppercase">
        <span>Mock IC Memo · ${m.tag}</span>
        <span>${m.verdict}</span>
      </div>
      <h2 class="text-2xl sm:text-3xl font-extrabold">${m.title}</h2>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-mono">
        ${m.meta.map(item => `<div class="p-2.5 rounded-lg theme-subtle"><span class="text-mut block">${item.label}</span>${item.val}</div>`).join('')}
      </div>
    </header>

    ${m.sections.map(s => `
      <section class="space-y-2.5 text-sm text-sec leading-relaxed">
        <h3 class="text-lg font-bold" style="color: var(--text-primary);">${s.heading}</h3>
        ${s.body}
      </section>
    `).join('')}

    <section class="space-y-3 text-sm text-sec">
      <h3 class="text-lg font-bold" style="color: var(--text-primary);">5. Bottom-Up Market Size (TAM / SAM / SOM)</h3>
      <div class="grid sm:grid-cols-3 gap-4">
        ${m.market.map(k => `
          <div class="p-4 rounded-xl theme-subtle">
            <div class="text-xs font-mono ${m.accent} uppercase">${k.label}</div>
            <div class="text-lg font-bold mt-1" style="color: var(--text-primary);">${k.val}</div>
            <p class="text-xs mt-1">${k.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="space-y-3 text-sm text-sec">
      <h3 class="text-lg font-bold" style="color: var(--text-primary);">6. Competitive Landscape</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="border-b font-mono text-mut" style="border-color: var(--border-color);">
              <th class="py-2 pr-4">Player</th><th class="py-2 pr-4">Geo</th><th class="py-2 pr-4">Model</th><th class="py-2">Differentiation</th>
            </tr>
          </thead>
          <tbody class="divide-y" style="border-color: var(--border-color);">
            ${m.comps.map(c => `
              <tr>
                <td class="py-2.5 pr-4 font-bold ${c.highlight ? m.accent : ''}" style="${c.highlight ? '' : 'color: var(--text-primary);'}">${c.name}</td>
                <td class="py-2.5 pr-4">${c.geo}</td>
                <td class="py-2.5 pr-4">${c.model}</td>
                <td class="py-2.5">${c.diff}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="space-y-2.5 text-sm text-sec p-5 rounded-2xl border ${m.verdictBox.cls}">
      <h3 class="text-base font-bold ${m.verdictBox.titleCls}">7. Key Risks & Diligence Verdict</h3>
      <ul class="list-disc pl-5 space-y-1.5 text-xs">
        ${m.verdictBox.items.map(i => `<li>${i}</li>`).join('')}
      </ul>
    </section>
  `;
}

// ---------- 5. BLOG & MARKET MAP ----------
function openBlogPost(id, updateHash = true) {
  const post = PORTFOLIO_DATA.dispatches[id];
  if (!post) return;
  document.getElementById('blog-list-view').classList.add('hidden');
  document.getElementById('blog-reader-view').classList.remove('hidden');
  document.getElementById('blog-reader-content').innerHTML = `
    <div class="flex items-center justify-between gap-3">
      <span class="text-xs font-mono ${post.accent} uppercase">${post.tag}</span>
      <button onclick="copyDirectLink('blog/${id}')" class="text-xs font-mono px-2.5 py-1 rounded-lg theme-subtle hover:border-emerald-400">🔗 Share Essay</button>
    </div>
    <h2 class="text-2xl sm:text-3xl font-extrabold" style="color: var(--text-primary);">${post.title}</h2>
    ${post.html}
  `;
  if (updateHash) window.location.hash = `blog/${id}`;
}

function closeBlogPost(updateHash = true) {
  document.getElementById('blog-reader-view').classList.add('hidden');
  document.getElementById('blog-list-view').classList.remove('hidden');
  if (updateHash) window.location.hash = 'blog';
}

function renderMarketMap() {
  const grid = document.getElementById('market-map-grid');
  grid.innerHTML = PORTFOLIO_DATA.marketMap.map(item => `
    <div class="map-card p-4 rounded-xl theme-card" data-cat="${item.cat}">
      <div class="flex justify-between text-[10px] font-mono ${item.accent} uppercase"><span>${item.tag}</span><span>${item.stage}</span></div>
      <div class="font-bold mt-1">${item.name}</div>
      <p class="text-xs text-sec mt-1">${item.desc}</p>
    </div>
  `).join('');
}

function setMapCat(cat, btn) {
  activeCat = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.remove('bg-emerald-500', 'text-black', 'font-bold');
    b.classList.add('theme-subtle', 'text-sec');
  });
  btn.classList.remove('theme-subtle', 'text-sec');
  btn.classList.add('bg-emerald-500', 'text-black', 'font-bold');
  filterMap();
}

function filterMap() {
  const q = document.getElementById('map-search').value.toLowerCase();
  document.querySelectorAll('.map-card').forEach(c => {
    const ok = (activeCat === 'all' || c.dataset.cat === activeCat) && c.innerText.toLowerCase().includes(q);
    c.style.display = ok ? 'block' : 'none';
  });
}

// ---------- 6. SOURCING RENDERER ----------
function renderSourcing() {
  const wrap = document.getElementById('sourcing-list');
  wrap.innerHTML = PORTFOLIO_DATA.sourcing.map(s => `
    <div class="p-6 sm:p-8 rounded-2xl theme-card grid lg:grid-cols-12 gap-6">
      <div class="lg:col-span-8 space-y-3">
        <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span class="px-2.5 py-0.5 rounded font-bold ${s.badgeCls}">${s.badge}</span>
          <span class="text-mut">${s.loc}</span>
        </div>
        <h2 class="text-2xl font-bold">${s.name}</h2>
        <p class="text-sm text-sec leading-relaxed"><strong>What They Build:</strong> ${s.what}</p>
        <p class="text-sm text-sec leading-relaxed"><strong>Traction & Why Now:</strong> ${s.whyNow}</p>
      </div>
      <div class="lg:col-span-4 p-5 rounded-xl theme-subtle space-y-3 flex flex-col justify-between">
        <div>
          <div class="text-[11px] font-mono ${s.fundColor} uppercase">Target Fund Fit</div>
          <div class="text-lg font-extrabold mt-1">${s.fund}</div>
          <p class="text-xs text-sec mt-2 leading-relaxed"><strong>Why Invest Today:</strong> ${s.rationale}</p>
        </div>
        <div class="text-[11px] font-mono text-mut border-t pt-3" style="border-color: var(--border-color);">Diligence Q1: ${s.q1}</div>
      </div>
    </div>
  `).join('');
}

// ---------- 7. SEED SCORECARD & UNIT ECONOMICS SIMULATOR ----------
const presets = {
  annette: { w1: 17, w2: 18, w3: 17, w4: 13, w5: 14, name: "Annette (GLP-1 Companion)" },
  encarta: { w1: 16, w2: 18, w3: 19, w4: 19, w5: 14, name: "En Carta Diagnostics" },
  oteo:    { w1: 18, w2: 19, w3: 22, w4: 12, w5: 12, name: "OTEO Care (HTNM)" },
  trap:    { w1: 7,  w2: 9,  w3: 8,  w4: 15, w5: 6,  name: "Typical Hospital Pilot Trap" }
};

function loadPreset(k) {
  const p = presets[k];
  ['w1','w2','w3','w4','w5'].forEach(f => document.getElementById('s-' + f).value = p[f]);
  document.getElementById('preset-title').textContent = "Active: " + p.name;
  updateScorecard(true);
}

function updateScorecard(fromPreset = false) {
  if (!fromPreset) document.getElementById('preset-title').textContent = "Active: Custom Evaluation";
  const w1 = +document.getElementById('s-w1').value, w2 = +document.getElementById('s-w2').value,
        w3 = +document.getElementById('s-w3').value, w4 = +document.getElementById('s-w4').value,
        w5 = +document.getElementById('s-w5').value;
  document.getElementById('val-w1').textContent = `${w1} / 20`;
  document.getElementById('val-w2').textContent = `${w2} / 20`;
  document.getElementById('val-w3').textContent = `${w3} / 25`;
  document.getElementById('val-w4').textContent = `${w4} / 20`;
  document.getElementById('val-w5').textContent = `${w5} / 15`;

  const total = w1 + w2 + w3 + w4 + w5;
  document.getElementById('total-score').innerHTML = `${total}<span class="text-xl text-mut">/100</span>`;
  const badge = document.getElementById('verdict-badge'), sum = document.getElementById('verdict-summary');
  if (total >= 78) {
    badge.textContent = "Strong IC Conviction";
    badge.className = "px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30";
    sum.textContent = "High alignment across clinical workflow, regulatory path, and payer economics. Advance to Partner IC.";
  } else if (total >= 58) {
    badge.textContent = "Conditional Diligence";
    badge.className = "px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30";
    sum.textContent = "Promising asset with 1–2 structural bottlenecks (procurement inertia or payer clarity).";
  } else {
    badge.textContent = "Pass / Pilot Trap Risk";
    badge.className = "px-3.5 py-1.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30";
    sum.textContent = "High risk of unpaid pilot purgatory: severe clinician friction, unclear payer, or prolonged MDR timelines.";
  }

  const ratios = [
    { s: w1/20, m: "Workflow Friction Warning: Audit clicks added to MD/nurse routine and EHR API readiness." },
    { s: w2/20, m: "Regulatory Drag Warning: Audit MDR Class IIa/IIb notified-body queue or FDA 510(k) timeline." },
    { s: w3/25, m: "Payer Risk Warning: Test willingness-to-pay outside temporary public innovation grants." },
    { s: w4/20, m: "Defensibility Warning: Evaluate IP moat vs. wrapper risk against incumbent EHR/MedTech vendors." },
    { s: w5/15, m: "Distribution Warning: Audit CAC payback across fragmented European hospital buyers." }
  ].sort((a,b) => a.s - b.s);
  document.getElementById('verdict-flag').textContent = ratios[0].m;
}

function updateUnitEcon() {
  const acv = +document.getElementById('ue-acv').value;
  const gm = +document.getElementById('ue-gm').value / 100;
  const churn = +document.getElementById('ue-churn').value / 100;
  const cac = +document.getElementById('ue-cac').value;
  const clients = +document.getElementById('ue-clients').value;

  const monthlyRev = acv / 12;
  const ltv = (monthlyRev * gm) / Math.max(churn, 0.005);
  const ratio = ltv / Math.max(cac, 1);
  const payback = cac / Math.max(monthlyRev * gm, 1);
  const som = (acv * clients) / 1e6;

  document.getElementById('out-ltv').textContent = `€${Math.round(ltv).toLocaleString()}`;
  document.getElementById('out-ratio').textContent = `${ratio.toFixed(1)}x`;
  document.getElementById('out-payback').textContent = `${payback.toFixed(1)} mo`;
  document.getElementById('out-som').textContent = `€${som.toFixed(1)}M ARR`;
}

// ---------- 8. GRAB A COFFEE (WEB3FORMS + FALLBACK) ----------
function selectCoffeeOption(type, val, btn) {
  coffeeState[type] = val;
  const cls = type === 'format' ? '.coffee-format' : '.coffee-topic';
  document.querySelectorAll(cls).forEach(b => {
    b.classList.remove('border', 'border-emerald-500', 'bg-acc-soft');
    b.classList.add('theme-subtle');
  });
  btn.classList.remove('theme-subtle');
  btn.classList.add('border', 'border-emerald-500', 'bg-acc-soft');
}

function buildCoffeeMessage() {
  const name = document.getElementById('c-name').value || '[Your Name / Fund]';
  const time = document.getElementById('c-time').value;
  const note = document.getElementById('c-note').value;
  return `Hi Ruben,\n\nI saw your HealthTech VC portfolio and would love to connect for a ${coffeeState.format}.\n\n• Topic: ${coffeeState.topic}\n• Preferred Window: ${time}\n${note ? '• Note: ' + note + '\n' : ''}\nBest,\n${name}`;
}

async function submitCoffeeForm(e) {
  e.preventDefault();
  const senderEmail = document.getElementById('c-email').value;
  const name = document.getElementById('c-name').value || 'Visitor';
  const msg = buildCoffeeMessage();
  const btn = document.getElementById('coffee-submit-btn');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const res = await fetch('/api/coffee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email: senderEmail,
        topic: coffeeState.topic,
        message: msg
      })
    });

    if (res.ok) {
      document.getElementById('coffee-success').classList.remove('hidden');
      showToast('Coffee invite sent straight to Ruben!');
      return;
    }

    const data = await res.json().catch(() => ({}));
    if (data.fallback) {
      const subject = encodeURIComponent(`Coffee / Intro — ${coffeeState.topic}`);
      window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${encodeURIComponent(msg)}`;
      showToast('Opening your email client!');
      return;
    }

    throw new Error('Request failed');
  } catch {
    navigator.clipboard.writeText(msg);
    showToast('Invite copied to clipboard! Paste in LinkedIn.');
  } finally {
    btn.textContent = '☕ Send Coffee Request';
    btn.disabled = false;
  }
}
function copyCoffeeDM() {
  navigator.clipboard.writeText(buildCoffeeMessage());
  showToast('Invite copied! Ready to paste in LinkedIn.');
}

// ---------- BOOTSTRAP ----------
document.addEventListener('DOMContentLoaded', () => {
  initFundPersonalization();
  renderMemo('annette');
  renderMarketMap();
  renderSourcing();
  updateScorecard(true);
  updateUnitEcon();
  initRoute();
});