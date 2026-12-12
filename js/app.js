const VALID_PAGES = ['home', 'desk', 'beliefs', 'memos', 'market', 'sourcing', 'notes', 'cv', 'coffee'];
let activeMemoId = 'annette';
let activeMapCategory = 'All';
let activeNoteId = 'uncomfortable-questions';
let activeNoteCategory = 'All';
let activeMarketSector = 'All';
let activeCvSection = 'All';
let activeDealStatus = 'All';
let coffeeState = {
  type: 'Coffee'
};

// ---------- UTILITIES ----------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('opacity-0', 'pointer-events-none');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.classList.add('opacity-0', 'pointer-events-none');
  }, 2400);
}

function copyEmail() {
  const email = PORTFOLIO_DATA.email;
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Copied: ${email}`);
  }).catch(() => {
    window.location.href = `mailto:${email}`;
  });
}

// ---------- ?fund= PERSONALIZATION ----------
function initFundPersonalization() {
  const params = new URLSearchParams(window.location.search);
  const fund = params.get('fund');
  const note = document.getElementById('fund-note');
  if (fund && note) {
    note.textContent = `Prepared for the team at ${fund.trim()}.`;
    note.classList.remove('hidden');
  }
}

// ---------- ROUTING ----------
function navigateTo(route) {
  const clean = (route || 'home').replace(/^#/, '');
  const parts = clean.split('/');
  const page = VALID_PAGES.includes(parts[0]) ? parts[0] : 'home';

  if (page === 'memos' && parts[1] && PORTFOLIO_DATA.memos[parts[1]]) {
    activeMemoId = parts[1];
  }
  if (page === 'notes' && parts[1] && PORTFOLIO_DATA.notes.some(n => n.id === parts[1])) {
    activeNoteId = parts[1];
  }

  document.querySelectorAll('.page-view').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${page}`);
  });

  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === page);
  });

  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.add('hidden');
  }

  if (page === 'memos') {
    renderMemo(activeMemoId);
  }
  if (page === 'notes') {
    renderNotes();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function handleHashChange() {
  const hash = window.location.hash || '#home';
  navigateTo(hash);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

// ---------- BELIEFS (Q&A) & DILIGENCE TOOLS ----------
function renderBeliefs() {
  const container = document.getElementById('beliefs-list');
  if (!container) return;
  container.innerHTML = PORTFOLIO_DATA.beliefsQA.map((item, idx) => `
    <div class="qa-card" id="${item.id}" data-open="${idx === 0 ? 'true' : 'false'}">
      <button type="button" onclick="toggleBeliefQA('${item.id}')"
        class="w-full text-left p-5 flex items-start justify-between gap-4">
        <div>
          <div class="font-mono-label text-[11px] uppercase text-[#666666] mb-1">Q${idx + 1} · ${item.tag}</div>
          <h3 class="text-base font-semibold text-[#111111] leading-snug">${item.question}</h3>
        </div>
        <span class="qa-icon font-mono-label text-sm text-[#111111] shrink-0 mt-1">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="qa-answer px-5 pb-5 pt-1 border-t hairline">
        <p class="text-sm text-[#222222] leading-relaxed mt-3">${item.answer}</p>
        <p class="font-mono-label text-xs text-[#666666] mt-3">Takeaway: ${item.takeaway}</p>
      </div>
    </div>
  `).join('');
}

function toggleBeliefQA(id) {
  const card = document.getElementById(id);
  if (!card) return;
  const isOpen = card.getAttribute('data-open') === 'true';
  card.setAttribute('data-open', isOpen ? 'false' : 'true');
  const icon = card.querySelector('.qa-icon');
  if (icon) icon.textContent = isOpen ? '+' : '−';
}

function setAllBeliefsQA(open) {
  document.querySelectorAll('.qa-card').forEach(card => {
    card.setAttribute('data-open', open ? 'true' : 'false');
    const icon = card.querySelector('.qa-icon');
    if (icon) icon.textContent = open ? '−' : '+';
  });
}

function applyScorecardPreset(key) {
  const p = PORTFOLIO_DATA.scorecardPresets[key];
  if (!p) return;
  document.getElementById('sc-w1').value = p.w1;
  document.getElementById('sc-w2').value = p.w2;
  document.getElementById('sc-w3').value = p.w3;
  document.getElementById('sc-w4').value = p.w4;
  document.getElementById('sc-w5').value = p.w5;

  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.preset === key);
  });
  updateScorecard(false);
}

function updateScorecard(clearPreset = true) {
  if (clearPreset) {
    document.querySelectorAll('[data-preset]').forEach(btn => btn.classList.remove('active'));
  }

  const w1 = Number(document.getElementById('sc-w1').value);
  const w2 = Number(document.getElementById('sc-w2').value);
  const w3 = Number(document.getElementById('sc-w3').value);
  const w4 = Number(document.getElementById('sc-w4').value);
  const w5 = Number(document.getElementById('sc-w5').value);

  document.getElementById('val-w1').textContent = `${w1}/20`;
  document.getElementById('val-w2').textContent = `${w2}/20`;
  document.getElementById('val-w3').textContent = `${w3}/25`;
  document.getElementById('val-w4').textContent = `${w4}/20`;
  document.getElementById('val-w5').textContent = `${w5}/15`;

  const total = w1 + w2 + w3 + w4 + w5;
  document.getElementById('sc-total').textContent = `${total} / 100`;

  const verdictEl = document.getElementById('sc-verdict');
  const summaryEl = document.getElementById('sc-summary');
  if (total >= 75) {
    verdictEl.textContent = 'HIGH-CONVICTION SEED';
    summaryEl.textContent = 'Strong workflow fit, clear payer or regulatory path, and credible distribution wedge.';
  } else if (total >= 58) {
    verdictEl.textContent = 'HOLD — TARGETED DILIGENCE';
    summaryEl.textContent = 'Promising asset with 1–2 structural bottlenecks around reimbursement or procurement.';
  } else {
    verdictEl.textContent = 'ALERT — PILOT TRAP RISK';
    summaryEl.textContent = 'High risk of unpaid hospital pilot purgatory or clinician workflow friction.';
  }

  const ratios = [
    { ratio: w1 / 20, msg: 'Top Watchout: Audit extra clicks added to MD/nurse routine and EHR integration.' },
    { ratio: w2 / 20, msg: 'Top Watchout: Audit EU MDR Class IIa/IIb Notified Body queue or FDA 510(k) timeline.' },
    { ratio: w3 / 25, msg: 'Top Watchout: Validate payer willingness outside temporary innovation grants.' },
    { ratio: w4 / 20, msg: 'Top Watchout: Stress-test IP defensibility against incumbent EHR or MedTech vendors.' },
    { ratio: w5 / 15, msg: 'Top Watchout: Verify CAC payback across fragmented European hospital buyers.' }
  ].sort((a, b) => a.ratio - b.ratio);

  document.getElementById('sc-watchout').textContent = ratios[0].msg;
}

function updateUnitEcon() {
  const acv = Number(document.getElementById('ue-acv').value) || 0;
  const gm = (Number(document.getElementById('ue-gm').value) || 0) / 100;
  const churn = Math.max((Number(document.getElementById('ue-churn').value) || 0) / 100, 0.005);
  const cac = Math.max(Number(document.getElementById('ue-cac').value) || 1, 1);
  const clients = Number(document.getElementById('ue-clients').value) || 0;

  const monthlyRev = acv / 12;
  const grossMonthlyMargin = Math.max(monthlyRev * gm, 1);
  const ltv = (monthlyRev * gm) / churn;
  const ratio = ltv / cac;
  const payback = cac / grossMonthlyMargin;
  const som = (acv * clients) / 1e6;

  document.getElementById('out-ltv').textContent = `€${Math.round(ltv).toLocaleString('en-US')}`;
  document.getElementById('out-ratio').textContent = `${ratio.toFixed(1)}x`;
  document.getElementById('out-payback').textContent = `${payback.toFixed(1)} mo`;
  document.getElementById('out-som').textContent = `€${som.toFixed(1)}M`;
}

// ---------- INVESTMENT MEMOS ----------
function switchMemo(id) {
  if (!PORTFOLIO_DATA.memos[id]) return;
  activeMemoId = id;
  window.location.hash = `#memos/${id}`;
}

function renderMemo(id) {
  const memo = PORTFOLIO_DATA.memos[id] || PORTFOLIO_DATA.memos.annette;
  activeMemoId = memo.id;

  document.querySelectorAll('[data-memo-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.memoTab === memo.id);
  });

  const container = document.getElementById('memo-content');
  if (!container) return;

  container.innerHTML = `
    <div class="box p-6 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="font-mono-label text-xs uppercase tracking-wider text-[#666666]">${memo.tag}</span>
        <span class="font-mono-label text-xs px-2 py-0.5 border border-[#111111] text-[#111111]">${memo.verdict}</span>
      </div>
      <h2 class="text-xl sm:text-2xl font-semibold text-[#111111] tracking-tight mb-5">${memo.title}</h2>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t hairline text-xs">
        ${memo.meta.map(m => `
          <div>
            <div class="font-mono-label text-[11px] uppercase text-[#666666]">${m.label}</div>
            <div class="font-medium text-[#111111] mt-0.5">${m.val}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="space-y-6">
      ${memo.sections.map(s => `
        <section class="border-b hairline pb-5">
          <h3 class="text-base font-semibold text-[#111111] mb-2">${s.heading}</h3>
          <div class="text-sm text-[#222222] leading-relaxed">${s.body}</div>
        </section>
      `).join('')}

      <section class="border-b hairline pb-5">
        <h3 class="text-base font-semibold text-[#111111] mb-3">05. Bottom-Up TAM / SAM / SOM</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${memo.market.map(m => `
            <div class="box p-4">
              <div class="font-mono-label text-[11px] uppercase text-[#666666]">${m.label}</div>
              <div class="text-lg font-semibold text-[#111111] my-1">${m.val}</div>
              <p class="text-xs text-[#666666] leading-snug">${m.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="border-b hairline pb-5">
        <h3 class="text-base font-semibold text-[#111111] mb-3">06. Competitive Landscape</h3>
        <div class="overflow-x-auto border hairline">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-[#fafafa] border-b hairline font-mono-label uppercase text-[#666666]">
              <tr>
                <th class="p-3">Company</th>
                <th class="p-3">Geo</th>
                <th class="p-3">Model</th>
                <th class="p-3">Differentiation</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#e5e5e5]">
              ${memo.comps.map(c => `
                <tr class="${c.highlight ? 'bg-[#fafafa] font-medium' : 'bg-white'}">
                  <td class="p-3 text-[#111111]">${c.name}</td>
                  <td class="p-3 text-[#666666]">${c.geo}</td>
                  <td class="p-3 text-[#666666]">${c.model}</td>
                  <td class="p-3 text-[#222222]">${c.diff}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3 class="text-base font-semibold text-[#111111] mb-3">07. Key Risks & Diligence Questions</h3>
        <ul class="list-disc pl-5 space-y-2 text-sm text-[#222222]">
          ${memo.verdictItems.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </section>
    </div>
  `;
}

function copyMemoLink() {
  const url = `${window.location.origin}${window.location.pathname}#memos/${activeMemoId}`;
  navigator.clipboard.writeText(url).then(() => {
    showToast('Direct memo link copied');
  });
}

function printActiveMemo() {
  const memoContent = document.getElementById('memo-content');
  const printEl = document.getElementById('print-container');
  if (!memoContent || !printEl) return;
  printEl.innerHTML = `
    <div style="margin-bottom:16px; border-bottom:1px solid #d4d4d4; padding-bottom:8px;">
      <div style="font-family:monospace; font-size:10px; text-transform:uppercase;">Ruben Legrandjacques · Healthcare VC Investment Memo</div>
    </div>
    ${memoContent.innerHTML}
  `;
  window.print();
}

function printCV() {
  const cvContent = document.getElementById('cv-printable');
  const printEl = document.getElementById('print-container');
  if (!cvContent || !printEl) return;
  printEl.innerHTML = cvContent.innerHTML;
  window.print();
}

// ---------- MARKET ANALYSIS & LIVE PUBLIC APIs ----------
function renderMarketOverview() {
  const pillarsEl = document.getElementById('market-pillars');
  if (pillarsEl) {
    pillarsEl.innerHTML = PORTFOLIO_DATA.marketAnalysis.pillars.map(p => `
      <div class="box p-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <h3 class="text-base font-semibold text-[#111111]">${p.title}</h3>
          <div class="font-mono-label text-[11px] text-[#666666]">
            ${p.sourceDate} ·
            <a class="editorial-link" href="${p.sourceUrl}" ${p.sourceUrl.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${p.sourceLabel} ↗</a>
          </div>
        </div>
        <ul class="list-disc pl-5 space-y-1.5 text-sm text-[#222222]">
          ${p.points.map(pt => `<li>${pt}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  const oppEl = document.getElementById('market-opportunities');
  if (oppEl) {
    oppEl.innerHTML = PORTFOLIO_DATA.marketAnalysis.opportunities.map(o => `
      <div class="box-white p-4">
        <div class="flex items-baseline justify-between gap-2 mb-1">
          <h4 class="text-sm font-semibold text-[#111111]">${o.title}</h4>
          <span class="font-mono-label text-[10px] uppercase text-[#666666]">${o.horizon}</span>
        </div>
        <p class="text-xs text-[#333333] leading-relaxed mb-1.5"><strong>Market Gap:</strong> ${o.gap}</p>
        <p class="text-xs text-[#666666] leading-relaxed"><strong>Angle:</strong> ${o.angle}</p>
      </div>
    `).join('');
  }

  renderFundingRounds();
}

function setMarketSectorFilter(sector) {
  activeMarketSector = sector;
  document.querySelectorAll('[data-mkt-sector]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mktSector === sector);
  });
  renderFundingRounds();
}

function renderFundingRounds() {
  const tbody = document.getElementById('funding-rounds-body');
  if (!tbody) return;
  const query = (document.getElementById('funding-search')?.value || '').trim().toLowerCase();

  const rounds = PORTFOLIO_DATA.marketAnalysis.fundingRounds.filter(r => {
    const matchSector = activeMarketSector === 'All' || r.sector.toLowerCase().includes(activeMarketSector.toLowerCase());
    const matchQuery = !query ||
      r.company.toLowerCase().includes(query) ||
      r.sector.toLowerCase().includes(query) ||
      r.investors.toLowerCase().includes(query);
    return matchSector && matchQuery;
  });

  if (rounds.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="p-4 text-xs text-[#666666]">No tracked funding rounds match "${escapeHtml(query)}".</td></tr>`;
    return;
  }

  tbody.innerHTML = rounds.map(r => `
    <tr class="bg-white hover:bg-[#fafafa]">
      <td class="p-2.5 font-medium text-[#111111]">
        <a class="editorial-link" href="${r.url}" ${r.internal ? '' : 'target="_blank" rel="noopener"'}>${r.company}</a>
      </td>
      <td class="p-2.5 text-[#666666]">${r.sector}</td>
      <td class="p-2.5 font-mono-label text-[#111111]">${r.amount} <span class="text-[#666666]">(${r.stage})</span></td>
      <td class="p-2.5 text-[#333333]">${r.investors}</td>
      <td class="p-2.5 font-mono-label text-[#666666] whitespace-nowrap">${r.date}</td>
      <td class="p-2.5 text-[#666666]">
        <a class="editorial-link" href="${r.url}" ${r.internal ? '' : 'target="_blank" rel="noopener"'}>${r.source} ↗</a>
      </td>
    </tr>
  `).join('');
}

function runPresetApiSearch(term) {
  const input = document.getElementById('api-query');
  if (input) input.value = term;
  runLiveHealthcareApis(term);
}

async function runLiveHealthcareApis(overrideTerm) {
  const input = document.getElementById('api-query');
  const query = (overrideTerm || (input ? input.value : '') || 'GLP-1 obesity').trim();
  const ctEl = document.getElementById('ct-results');
  const epmcEl = document.getElementById('epmc-results');
  const fdaEl = document.getElementById('fda-results');
  const hnEl = document.getElementById('hn-results');
  const statusEl = document.getElementById('api-status');
  if (!ctEl || !epmcEl) return;

  if (statusEl) statusEl.textContent = `Refreshing live feeds for "${query}" across ClinicalTrials.gov, Europe PMC, openFDA & Hacker News...`;
  ctEl.innerHTML = `<p class="text-xs text-[#666666]">Loading recruiting trials in France...</p>`;
  epmcEl.innerHTML = `<p class="text-xs text-[#666666]">Loading biomedical publications...</p>`;
  if (fdaEl) fdaEl.innerHTML = `<p class="text-xs text-[#666666]">Loading FDA 510(k) clearances...</p>`;
  if (hnEl) hnEl.innerHTML = `<p class="text-xs text-[#666666]">Loading recent startup &amp; AI discussions...</p>`;

  const ctUrl = `https://clinicaltrials.gov/api/v2/studies?query.term=${encodeURIComponent(query)}&query.locn=France&filter.overallStatus=RECRUITING&pageSize=4&format=json`;
  const epmcUrl = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(query)}&format=json&pageSize=4&sort_date=y`;
  const fdaQuery = query.split(/\s+/)[0] || 'diagnostic';
  const fdaUrl = `https://api.fda.gov/device/510k.json?search=device_name:${encodeURIComponent(fdaQuery)}&sort=decision_date:desc&limit=4`;
  const hnUrl = `https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(query + ' startup OR biotech OR health')}&tags=story&hitsPerPage=4`;

  const [ctRes, epmcRes, fdaRes, hnRes] = await Promise.allSettled([
    fetch(ctUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(epmcUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(fdaUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(hnUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  ]);

  if (ctRes.status === 'fulfilled') {
    const studies = ctRes.value.studies || [];
    if (studies.length === 0) {
      ctEl.innerHTML = `<p class="text-xs text-[#666666]">No recruiting French trials found for "${escapeHtml(query)}".</p>`;
    } else {
      ctEl.innerHTML = studies.map(s => {
        const p = s.protocolSection || {};
        const nct = p.identificationModule?.nctId || '';
        const title = p.identificationModule?.briefTitle || 'Untitled Study';
        const sponsor = p.sponsorCollaboratorsModule?.leadSponsor?.name || 'Sponsor N/A';
        const updated = p.statusModule?.lastUpdateSubmitDate || 'N/A';
        const phases = (p.designModule?.phases || []).join(', ') || 'Observational';
        return `
          <div class="border-b hairline pb-2.5 last:border-b-0 last:pb-0">
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono-label text-[#666666]">
              <span>${escapeHtml(nct)} · ${escapeHtml(phases)} · Updated ${escapeHtml(updated)}</span>
              <a class="editorial-link" href="https://clinicaltrials.gov/study/${encodeURIComponent(nct)}" target="_blank" rel="noopener">View ↗</a>
            </div>
            <div class="text-xs font-medium text-[#111111] mt-0.5">${escapeHtml(title)}</div>
            <div class="text-[11px] text-[#666666] mt-0.5">${escapeHtml(sponsor)}</div>
          </div>
        `;
      }).join('');
    }
  } else {
    ctEl.innerHTML = `<p class="text-xs text-[#666666]">ClinicalTrials.gov feed unavailable right now.</p>`;
  }

  if (epmcRes.status === 'fulfilled') {
    const results = epmcRes.value.resultList?.result || [];
    if (results.length === 0) {
      epmcEl.innerHTML = `<p class="text-xs text-[#666666]">No Europe PMC papers found for "${escapeHtml(query)}".</p>`;
    } else {
      epmcEl.innerHTML = results.map(r => {
        const title = r.title || 'Untitled';
        const journal = r.journalTitle || r.pubType || 'Preprint / Journal';
        const date = r.firstPublicationDate || r.pubYear || '';
        const link = r.pmid ? `https://europepmc.org/article/MED/${encodeURIComponent(r.pmid)}` : `https://europepmc.org/search?query=${encodeURIComponent(title)}`;
        return `
          <div class="border-b hairline pb-2.5 last:border-b-0 last:pb-0">
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono-label text-[#666666]">
              <span>${escapeHtml(journal)} · ${escapeHtml(date)}</span>
              <a class="editorial-link" href="${link}" target="_blank" rel="noopener">Read ↗</a>
            </div>
            <div class="text-xs font-medium text-[#111111] mt-0.5">${escapeHtml(title)}</div>
          </div>
        `;
      }).join('');
    }
  } else {
    epmcEl.innerHTML = `<p class="text-xs text-[#666666]">Europe PMC feed unavailable right now.</p>`;
  }

  if (fdaEl) {
    if (fdaRes.status === 'fulfilled') {
      const devices = fdaRes.value.results || [];
      if (devices.length === 0) {
        fdaEl.innerHTML = `<p class="text-xs text-[#666666]">No recent FDA 510(k) clearances found for "${escapeHtml(fdaQuery)}".</p>`;
      } else {
        fdaEl.innerHTML = devices.map(d => {
          const kNum = d.k_number || '';
          const name = d.device_name || 'Medical Device';
          const applicant = d.applicant || 'Applicant N/A';
          const date = d.decision_date || '';
          const url = kNum ? `https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=${encodeURIComponent(kNum)}` : 'https://open.fda.gov/';
          return `
            <div class="border-b hairline pb-2.5 last:border-b-0 last:pb-0">
              <div class="flex items-center justify-between gap-2 text-[11px] font-mono-label text-[#666666]">
                <span>${escapeHtml(kNum)} · Cleared ${escapeHtml(date)}</span>
                <a class="editorial-link" href="${url}" target="_blank" rel="noopener">FDA ↗</a>
              </div>
              <div class="text-xs font-medium text-[#111111] mt-0.5">${escapeHtml(name)}</div>
              <div class="text-[11px] text-[#666666] mt-0.5">${escapeHtml(applicant)}</div>
            </div>
          `;
        }).join('');
      }
    } else {
      fdaEl.innerHTML = `<p class="text-xs text-[#666666]">No matching FDA 510(k) records or feed temporarily unavailable.</p>`;
    }
  }

  if (hnEl) {
    if (hnRes.status === 'fulfilled') {
      const hits = hnRes.value.hits || [];
      if (hits.length === 0) {
        hnEl.innerHTML = `<p class="text-xs text-[#666666]">No recent startup stories found for "${escapeHtml(query)}".</p>`;
      } else {
        hnEl.innerHTML = hits.map(h => {
          const title = h.title || 'Untitled';
          const url = h.url || `https://news.ycombinator.com/item?id=${encodeURIComponent(h.objectID)}`;
          const date = h.created_at ? h.created_at.slice(0, 10) : '';
          let host = 'news.ycombinator.com';
          try { host = new URL(url).hostname.replace(/^www\./, ''); } catch {}
          return `
            <div class="border-b hairline pb-2.5 last:border-b-0 last:pb-0">
              <div class="flex items-center justify-between gap-2 text-[11px] font-mono-label text-[#666666]">
                <span>${escapeHtml(host)} · ${escapeHtml(date)}</span>
                <a class="editorial-link" href="${url}" target="_blank" rel="noopener">Open ↗</a>
              </div>
              <div class="text-xs font-medium text-[#111111] mt-0.5">${escapeHtml(title)}</div>
            </div>
          `;
        }).join('');
      }
    } else {
      hnEl.innerHTML = `<p class="text-xs text-[#666666]">Startup news feed unavailable right now.</p>`;
    }
  }

  if (statusEl) {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    statusEl.textContent = `Live feeds synced at ${now} for "${query}" · Sources: ClinicalTrials.gov, Europe PMC, openFDA, HN Algolia`;
  }
}

// ---------- SOURCING & HEALTHCARE MAP ----------
function renderSourcing() {
  const srcEl = document.getElementById('sourcing-list');
  if (srcEl) {
    srcEl.innerHTML = PORTFOLIO_DATA.sourcing.map(s => `
      <div class="box p-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h3 class="text-base font-semibold text-[#111111]">${s.name}</h3>
          <span class="font-mono-label text-xs text-[#666666]">${s.stage}</span>
        </div>
        <div class="font-mono-label text-xs text-[#111111] mb-2">${s.fit}</div>
        <p class="text-sm text-[#222222] mb-2">${s.summary}</p>
        <p class="text-xs text-[#444444]"><strong>Thesis:</strong> ${s.thesis}</p>
        <p class="text-xs text-[#666666] mt-1"><strong>Key Risk:</strong> ${s.risk}</p>
      </div>
    `).join('');
  }
}

// ---------- NOTES & THOUGHTS JOURNAL ----------
function setNoteCategory(cat) {
  activeNoteCategory = cat;
  document.querySelectorAll('[data-note-cat]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.noteCat === cat);
  });
  const matching = getFilteredNotes();
  if (matching.length > 0 && !matching.some(n => n.id === activeNoteId)) {
    activeNoteId = matching[0].id;
  }
  renderNotes();
}

function getFilteredNotes() {
  const sorted = [...PORTFOLIO_DATA.notes].sort((a, b) => b.date.localeCompare(a.date));
  return activeNoteCategory === 'All'
    ? sorted
    : sorted.filter(n => n.category === activeNoteCategory);
}

function selectNote(id) {
  activeNoteId = id;
  window.location.hash = `#notes/${id}`;
}

function copyNoteLink() {
  const url = `${window.location.origin}${window.location.pathname}#notes/${activeNoteId}`;
  navigator.clipboard.writeText(url).then(() => showToast('Note link copied'));
}

function renderNotes() {
  const listEl = document.getElementById('notes-list');
  const readerEl = document.getElementById('note-reader');
  if (!listEl || !readerEl) return;

  const notes = getFilteredNotes();
  if (notes.length === 0) {
    listEl.innerHTML = `<p class="text-xs text-[#666666]">No notes in this category.</p>`;
    readerEl.innerHTML = '';
    return;
  }

  const current = notes.find(n => n.id === activeNoteId) || notes[0];
  activeNoteId = current.id;

  listEl.innerHTML = notes.map(n => `
    <button type="button" onclick="selectNote('${n.id}')"
      class="w-full text-left p-4 border hairline transition-colors ${n.id === current.id ? 'bg-[#fafafa] border-[#111111]' : 'bg-white hover:bg-[#fafafa]'}">
      <div class="flex items-center justify-between gap-2 font-mono-label text-[11px] text-[#666666]">
        <span>${n.dateLabel}</span>
        <span>${n.category} · ${n.readTime}</span>
      </div>
      <div class="text-sm font-semibold text-[#111111] mt-1">${n.title}</div>
      <p class="text-xs text-[#666666] mt-1">${n.summary}</p>
    </button>
  `).join('');

  readerEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
      <span class="font-mono-label text-xs text-[#666666]">${current.dateLabel} · ${current.category} · ${current.readTime}</span>
      <button type="button" onclick="copyNoteLink()" class="btn-outline px-2.5 py-1 text-[11px] font-mono-label">Copy Note Link</button>
    </div>
    <h2 class="text-xl font-semibold text-[#111111] mb-4">${current.title}</h2>
    <div class="text-sm text-[#222222] leading-relaxed">${current.body}</div>
  `;
}

function setMapCategory(cat) {
  activeMapCategory = cat;
  document.querySelectorAll('[data-map-cat]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mapCat === cat);
  });
  renderMarketMap();
}

function renderMarketMap() {
  const grid = document.getElementById('market-map-grid');
  if (!grid) return;
  const searchVal = (document.getElementById('map-search')?.value || '').trim().toLowerCase();

  const items = PORTFOLIO_DATA.marketMap.filter(item => {
    const matchesCat = activeMapCategory === 'All' || item.cat === activeMapCategory;
    const matchesQuery = !searchVal ||
      item.name.toLowerCase().includes(searchVal) ||
      item.cat.toLowerCase().includes(searchVal) ||
      item.desc.toLowerCase().includes(searchVal);
    return matchesCat && matchesQuery;
  });

  if (items.length === 0) {
    grid.innerHTML = `<p class="text-sm text-[#666666] col-span-full">No startups match "${escapeHtml(searchVal)}".</p>`;
    return;
  }

  grid.innerHTML = items.map(item => `
    <div class="box-white p-4">
      <div class="flex items-baseline justify-between gap-2">
        <h4 class="text-sm font-semibold text-[#111111]">${item.name}</h4>
        <span class="font-mono-label text-[10px] uppercase text-[#666666]">${item.cat}</span>
      </div>
      <div class="font-mono-label text-[11px] text-[#666666] mt-0.5 mb-1.5">${item.stage}</div>
      <p class="text-xs text-[#333333] leading-relaxed">${item.desc}</p>
    </div>
  `).join('');
}

// ---------- CV ----------
function setCvSection(section) {
  activeCvSection = section;
  document.querySelectorAll('[data-cv-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cvFilter === section);
  });
  renderCV();
}

function renderCV() {
  const el = document.getElementById('cv-printable');
  if (!el) return;
  const cv = PORTFOLIO_DATA.cv;
  const show = key => activeCvSection === 'All' || activeCvSection === key;

  el.innerHTML = `
    <div class="border-b hairline pb-4 mb-6 flex flex-wrap items-baseline justify-between gap-3">
      <div>
        <h2 class="text-xl font-semibold text-[#111111]">Ruben Legrandjacques</h2>
        <p class="text-sm text-[#666666]">Biomedical Engineering &amp; e-Health · Paris &amp; Europe</p>
      </div>
      <div class="text-xs font-mono-label text-[#666666] space-y-0.5 sm:text-right">
        <div id="cv-email-text">${PORTFOLIO_DATA.email}</div>
        <div>Paris, France · <a class="editorial-link" href="${PORTFOLIO_DATA.linkedin}" target="_blank" rel="noopener">linkedin.com/in/legrandjacques-ruben</a></div>
      </div>
    </div>

    <p class="text-sm text-[#222222] leading-relaxed mb-6">${cv.summary}</p>

    <div class="space-y-6">
      ${show('Professional') ? `
      <section>
        <div class="font-mono-label text-xs uppercase tracking-wider text-[#666666] mb-2.5">01. Professional Experience</div>
        <div class="space-y-3">
          ${cv.professional.map(e => `
            <div class="cv-block p-4">
              <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <strong class="text-sm font-semibold text-[#111111]">${e.role} — ${e.org}</strong>
                <span class="font-mono-label text-xs text-[#666666]">${e.location} · ${e.period}</span>
              </div>
              <div class="flex flex-wrap gap-1.5 my-2">
                ${e.metrics.map(m => `<span class="font-mono-label text-[11px] px-2 py-0.5 bg-[#fafafa] border hairline text-[#111111]">${m}</span>`).join('')}
              </div>
              <ul class="list-disc pl-5 space-y-1 text-sm text-[#333333]">
                ${e.bullets.map(b => `<li>${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${show('Entrepreneurship') ? `
      <section>
        <div class="font-mono-label text-xs uppercase tracking-wider text-[#666666] mb-2.5">02. Entrepreneurship &amp; Startup Experience</div>
        <div class="space-y-3">
          ${cv.entrepreneurship.map(e => `
            <div class="cv-block p-4">
              <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <strong class="text-sm font-semibold text-[#111111]">${e.role} — ${e.org}</strong>
                <span class="font-mono-label text-xs text-[#666666]">${e.location} · ${e.period}</span>
              </div>
              <div class="flex flex-wrap gap-1.5 my-2">
                ${e.metrics.map(m => `<span class="font-mono-label text-[11px] px-2 py-0.5 bg-[#fafafa] border hairline text-[#111111]">${m}</span>`).join('')}
              </div>
              <ul class="list-disc pl-5 space-y-1 text-sm text-[#333333]">
                ${e.bullets.map(b => `<li>${b}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${show('Projects') ? `
      <section>
        <div class="font-mono-label text-xs uppercase tracking-wider text-[#666666] mb-2.5">03. Key Projects &amp; Honors</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${cv.projects.map(p => `
            <div class="cv-block p-4">
              <div class="flex items-baseline justify-between gap-2 mb-1">
                <span class="font-mono-label text-[11px] uppercase text-[#666666]">${p.tag}</span>
                <span class="font-mono-label text-[11px] px-1.5 py-0.5 border hairline text-[#111111]">${p.metric}</span>
              </div>
              <h4 class="text-sm font-semibold text-[#111111] mb-1">${p.title}</h4>
              <p class="text-xs text-[#333333] leading-relaxed">${p.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${show('Education') ? `
      <section>
        <div class="font-mono-label text-xs uppercase tracking-wider text-[#666666] mb-2.5">04. Education</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${cv.education.map(ed => `
            <div class="cv-block p-4">
              <div class="font-mono-label text-[11px] text-[#666666] mb-1">${ed.location}</div>
              <h4 class="text-sm font-semibold text-[#111111]">${ed.degree}</h4>
              <div class="text-xs font-mono-label text-[#444444] mt-0.5 mb-1.5">${ed.school}</div>
              <p class="text-xs text-[#333333] leading-relaxed">${ed.details}</p>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${show('Skills') ? `
      <section>
        <div class="font-mono-label text-xs uppercase tracking-wider text-[#666666] mb-2.5">05. Skills &amp; Achievements</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${cv.skillsAndAchievements.map(s => `
            <div class="cv-block p-4">
              <div class="font-mono-label text-xs uppercase text-[#111111] mb-2">${s.group}</div>
              <ul class="list-disc pl-5 space-y-1 text-xs text-[#333333] leading-relaxed">
                ${s.items.map(i => `<li>${i}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>` : ''}
    </div>
  `;
}

// ---------- SIMPLE COFFEE / CALL FORM (/api/coffee) ----------
function selectContactType(type, btn) {
  coffeeState.type = type;
  document.querySelectorAll('[data-contact-type]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function buildCoffeeMessage() {
  const name = (document.getElementById('c-name')?.value || '').trim() || '[Your Name]';
  const social = (document.getElementById('c-social')?.value || '').trim() || '[LinkedIn / Social]';
  const datetime = (document.getElementById('c-datetime')?.value || '').trim() || 'Flexible';
  const note = (document.getElementById('c-note')?.value || '').trim();
  return `Hi Ruben,\n\nI'd like to schedule a ${coffeeState.type}.\n\n- Name: ${name}\n- Social / LinkedIn: ${social}\n- Preferred Date & Time: ${datetime}\n- Reason / Note: ${note}\n\nBest,\n${name}`;
}

async function submitCoffeeForm(e) {
  e.preventDefault();
  const btn = document.getElementById('coffee-submit-btn');
  const statusBox = document.getElementById('coffee-status');
  const name = (document.getElementById('c-name')?.value || '').trim();
  const social = (document.getElementById('c-social')?.value || '').trim();
  const message = buildCoffeeMessage();
  const replyEmail = social.includes('@') ? social : PORTFOLIO_DATA.email;

  btn.disabled = true;
  btn.textContent = 'Sending...';
  if (statusBox) statusBox.classList.add('hidden');

  try {
    const res = await fetch('/api/coffee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email: replyEmail, topic: coffeeState.type, message })
    });

    if (res.ok) {
      if (statusBox) {
        statusBox.textContent = `${coffeeState.type} request sent. Looking forward to connecting.`;
        statusBox.classList.remove('hidden');
      }
      showToast(`${coffeeState.type} request sent`);
      return;
    }

    const data = await res.json().catch(() => ({}));
    if (res.status === 501 || data.fallback) {
      const targetEmail = PORTFOLIO_DATA.email;
      const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(`${coffeeState.type} Request — ${name}`)}&body=${encodeURIComponent(message)}`;
      window.location.href = mailto;
      await navigator.clipboard.writeText(message).catch(() => {});
      if (statusBox) {
        statusBox.textContent = `Opening your email client (${targetEmail}) — request details also copied to clipboard.`;
        statusBox.classList.remove('hidden');
      }
      showToast('Opening email client');
      return;
    }
    throw new Error('Request failed');
  } catch {
    await navigator.clipboard.writeText(message).catch(() => {});
    if (statusBox) {
      statusBox.textContent = `Request copied to clipboard — send via email (${PORTFOLIO_DATA.email}) or LinkedIn.`;
      statusBox.classList.remove('hidden');
    }
    showToast('Request copied to clipboard');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send request';
  }
}

// ---------- BACK TO TOP ----------
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 260);
  }, { passive: true });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- TICKER & VC DESK ----------
function renderTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;
  const itemsHtml = PORTFOLIO_DATA.vcDesk.ticker.map(t => `
    <a href="${t.route}" class="inline-flex items-center gap-1.5 px-4 py-1.5 text-[11px] font-mono-label text-[#111111] hover:text-[#0055cc] whitespace-nowrap">
      <span class="font-medium">${t.sym}</span>
      <span class="text-[#111111]">${t.mult}</span>
      <span class="text-[#666666]">${t.delta}</span>
    </a>
  `).join('');
  // Duplicate once for seamless loop
  track.innerHTML = itemsHtml + itemsHtml;
}

function renderDeskKPIs() {
  const el = document.getElementById('desk-kpis');
  if (!el) return;
  el.innerHTML = PORTFOLIO_DATA.vcDesk.kpis.map(k => `
    <div class="box-white p-3">
      <div class="font-mono-label text-[11px] text-[#666666]">${k.label}</div>
      <div class="text-base sm:text-lg font-semibold text-[#111111] mt-0.5">${k.val}</div>
    </div>
  `).join('');
}

function renderFundChart() {
  const el = document.getElementById('desk-chart');
  if (!el) return;
  const data = PORTFOLIO_DATA.vcDesk.multiplesSeries;
  const w = 640;
  const h = 150;
  const padL = 34;
  const padR = 16;
  const padT = 14;
  const padB = 26;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const maxY = 2.0;

  const toX = idx => padL + (idx / (data.length - 1)) * innerW;
  const toY = val => padT + innerH - (val / maxY) * innerH;

  const tvpiPts = data.map((d, i) => `${toX(i).toFixed(1)},${toY(d.tvpi).toFixed(1)}`).join(' ');
  const dpiPts = data.map((d, i) => `${toX(i).toFixed(1)},${toY(d.dpi).toFixed(1)}`).join(' ');

  const gridLines = [0, 0.5, 1.0, 1.5, 2.0].map(val => {
    const y = toY(val).toFixed(1);
    return `
      <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e5e5e5" stroke-width="1" />
      <text x="${padL - 6}" y="${Number(y) + 3}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9" fill="#666666">${val.toFixed(1)}x</text>
    `;
  }).join('');

  const xLabels = data.map((d, i) => `
    <text x="${toX(i).toFixed(1)}" y="${h - 6}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#666666">${d.q}</text>
  `).join('');

  const tvpiDots = data.map((d, i) => `<circle cx="${toX(i).toFixed(1)}" cy="${toY(d.tvpi).toFixed(1)}" r="2.5" fill="#111111" />`).join('');
  const dpiDots = data.map((d, i) => `<circle cx="${toX(i).toFixed(1)}" cy="${toY(d.dpi).toFixed(1)}" r="2.5" fill="#666666" />`).join('');

  el.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-auto" role="img" aria-label="Fund TVPI and DPI chart">
      ${gridLines}
      ${xLabels}
      <polyline fill="none" stroke="#111111" stroke-width="1.75" points="${tvpiPts}" />
      <polyline fill="none" stroke="#666666" stroke-width="1.5" stroke-dasharray="4 3" points="${dpiPts}" />
      ${tvpiDots}
      ${dpiDots}
    </svg>
  `;
}

function updateRoundMath() {
  const pre = Number(document.getElementById('rm-pre')?.value) || 0;
  const size = Number(document.getElementById('rm-size')?.value) || 0;
  const check = Number(document.getElementById('rm-check')?.value) || 0;
  const exitVal = Number(document.getElementById('rm-exit')?.value) || 0;
  const laterDil = (Number(document.getElementById('rm-dil')?.value) || 0) / 100;

  const post = pre + size;
  const entryOwn = post > 0 ? check / post : 0;
  const exitOwn = entryOwn * Math.max(0, 1 - laterDil);
  const proceeds = exitVal * exitOwn;
  const mult = check > 0 ? proceeds / check : 0;

  document.getElementById('rm-post').textContent = `€${post.toFixed(1)}M`;
  document.getElementById('rm-entry-own').textContent = `${(entryOwn * 100).toFixed(2)}%`;
  document.getElementById('rm-exit-own').textContent = `${(exitOwn * 100).toFixed(2)}%`;
  document.getElementById('rm-proceeds').textContent = `€${proceeds.toFixed(1)}M`;
  document.getElementById('rm-mult').textContent = `${mult.toFixed(2)}x`;
}

function setDealStatus(status) {
  activeDealStatus = status;
  document.querySelectorAll('[data-deal-status]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.dealStatus === status);
  });
  renderDeskDealFlow();
}

function renderDeskDealFlow() {
  const tbody = document.getElementById('desk-dealflow-body');
  const countEl = document.getElementById('desk-dealflow-count');
  if (!tbody) return;

  const allDeals = PORTFOLIO_DATA.vcDesk.dealFlow;
  const filtered = activeDealStatus === 'All'
    ? allDeals
    : allDeals.filter(d => d.status.toLowerCase() === activeDealStatus.toLowerCase());

  if (countEl) countEl.textContent = `${filtered.length} of ${allDeals.length} deals`;

  tbody.innerHTML = filtered.map(d => `
    <tr class="bg-white hover:bg-[#fafafa] cursor-pointer" onclick="window.location.hash='${d.link}'">
      <td class="p-2.5 font-medium text-[#111111] underline decoration-[#d4d4d4] underline-offset-2">${d.company}</td>
      <td class="p-2.5 text-[#666666]">${d.sector}</td>
      <td class="p-2.5 text-[#666666]">${d.stage}</td>
      <td class="p-2.5 font-mono-label text-[#111111]">€${d.raise.toFixed(1)}M</td>
      <td class="p-2.5 font-mono-label text-[#111111]">€${d.pre.toFixed(1)}M</td>
      <td class="p-2.5 font-mono-label text-[#666666]">${d.dilution.toFixed(1)}%</td>
      <td class="p-2.5 font-mono-label text-[#111111]">${d.status}</td>
    </tr>
  `).join('');
}

function renderDeskPortfolio() {
  const tbody = document.getElementById('desk-portfolio-body');
  if (!tbody) return;
  const rows = PORTFOLIO_DATA.vcDesk.portfolio;
  let totalCost = 0;
  let totalVal = 0;

  const rowsHtml = rows.map(r => {
    totalCost += r.cost;
    totalVal += r.value;
    const widthPct = Math.min(100, (r.mult / 3.5) * 100).toFixed(1);
    const markerLeft = ((1.0 / 3.5) * 100).toFixed(1);
    return `
      <tr class="bg-white">
        <td class="p-2.5 font-medium text-[#111111]">${r.company}</td>
        <td class="p-2.5 text-[#666666]">${r.sector}</td>
        <td class="p-2.5 text-[#666666] whitespace-nowrap">${r.entry}</td>
        <td class="p-2.5 font-mono-label text-[#111111]">€${r.cost.toFixed(1)}M</td>
        <td class="p-2.5 font-mono-label text-[#111111]">€${r.value.toFixed(2)}M</td>
        <td class="p-2.5 font-mono-label text-[#111111]">${r.mult.toFixed(2)}x</td>
        <td class="p-2.5 min-w-[120px]">
          <div class="mult-bar-track" title="${r.mult.toFixed(2)}x">
            <div class="mult-bar-1x" style="left:${markerLeft}%"></div>
            <div class="mult-bar-fill" style="width:${widthPct}%"></div>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  const totalMult = totalCost > 0 ? totalVal / totalCost : 0;
  const totalWidth = Math.min(100, (totalMult / 3.5) * 100).toFixed(1);
  const markerLeft = ((1.0 / 3.5) * 100).toFixed(1);

  tbody.innerHTML = rowsHtml + `
    <tr class="bg-[#fafafa] font-semibold border-t border-[#111111]">
      <td class="p-2.5 text-[#111111]">Total</td>
      <td class="p-2.5"></td>
      <td class="p-2.5"></td>
      <td class="p-2.5 font-mono-label text-[#111111]">€${totalCost.toFixed(1)}M</td>
      <td class="p-2.5 font-mono-label text-[#111111]">€${totalVal.toFixed(2)}M</td>
      <td class="p-2.5 font-mono-label text-[#111111]">${totalMult.toFixed(2)}x</td>
      <td class="p-2.5">
        <div class="mult-bar-track">
          <div class="mult-bar-1x" style="left:${markerLeft}%"></div>
          <div class="mult-bar-fill" style="width:${totalWidth}%"></div>
        </div>
      </td>
    </tr>
  `;
}

function renderDeskNotes() {
  const el = document.getElementById('desk-notes-list');
  if (!el) return;
  el.innerHTML = PORTFOLIO_DATA.vcDesk.deskNotes.map(n => `
    <li><span class="font-mono-label text-xs text-[#666666] mr-2">${n.date}</span> ${n.text}</li>
  `).join('');
}

function runDeskCommand(e) {
  e.preventDefault();
  const input = document.getElementById('desk-cmd-input');
  const out = document.getElementById('desk-cmd-output');
  if (!input || !out) return;
  const raw = input.value.trim();
  const cmd = raw.toLowerCase();
  if (!cmd) return;

  out.classList.remove('hidden');

  if (cmd === 'help') {
    out.textContent = 'Commands: HELP · HOME · MEMOS · MARKET · SOURCING · CV · COFFEE · OPEN ANNETTE|ENCARTA|OTEO · FILTER ALL|TERM SHEET|DILIGENCE|SCREENING|PASSED · CLEAR';
  } else if (cmd === 'clear') {
    out.classList.add('hidden');
    out.textContent = '';
  } else if (['home', 'memos', 'market', 'sourcing', 'cv', 'coffee', 'beliefs'].includes(cmd)) {
    window.location.hash = `#${cmd}`;
    out.textContent = `Navigated to #${cmd}`;
  } else if (cmd.startsWith('open ')) {
    const target = cmd.replace('open ', '').trim();
    if (PORTFOLIO_DATA.memos[target]) {
      window.location.hash = `#memos/${target}`;
      out.textContent = `Opening memo: ${target}`;
    } else {
      out.textContent = `Unknown memo "${target}". Try: OPEN ANNETTE, OPEN ENCARTA, OPEN OTEO.`;
    }
  } else if (cmd.startsWith('filter ')) {
    const status = cmd.replace('filter ', '').trim();
    const match = ['All', 'Term sheet', 'Diligence', 'Screening', 'Passed'].find(s => s.toLowerCase() === status);
    if (match) {
      setDealStatus(match);
      out.textContent = `Deal flow filtered to: ${match}`;
    } else {
      out.textContent = `Unknown filter "${status}". Try: ALL, TERM SHEET, DILIGENCE, SCREENING, PASSED.`;
    }
  } else {
    out.textContent = `Unknown command "${raw}". Type HELP for available commands.`;
  }

  input.value = '';
}

// ---------- BOOTSTRAP ----------
document.addEventListener('DOMContentLoaded', () => {
  initFundPersonalization();
  initBackToTop();
  renderTicker();
  renderDeskKPIs();
  renderFundChart();
  updateRoundMath();
  renderDeskDealFlow();
  renderDeskPortfolio();
  renderDeskNotes();
  renderBeliefs();
  renderMemo('annette');
  renderMarketOverview();
  renderSourcing();
  renderNotes();
  renderMarketMap();
  renderCV();
  updateScorecard(false);
  updateUnitEcon();
  runLiveHealthcareApis('GLP-1 obesity');
  handleHashChange();
  window.addEventListener('hashchange', handleHashChange);
});
