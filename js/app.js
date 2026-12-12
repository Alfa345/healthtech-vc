const VALID_PAGES = ['home', 'market', 'beliefs', 'memos', 'sourcing', 'notes', 'cv', 'coffee'];
let activeMemoId = 'memo-1';
let activeMapCategory = 'All';
let activeNoteId = 'conversations-alumni-founders';
let activeNoteCategory = 'All';
let activeCvSection = 'All';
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

  if (page === 'memos' && parts[1] && PORTFOLIO_DATA.memos.some(m => m.id === parts[1])) {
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

  if (page === 'memos') renderMemo(activeMemoId);
  if (page === 'notes') renderNotes();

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

// ---------- BELIEFS (Q&A) ----------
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
        <p class="font-mono-label text-xs text-[#666666] mt-3">${item.takeaway}</p>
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

// ---------- INVESTMENT MEMOS (CLEAN READY-TO-FILL STRUCTURE) ----------
function switchMemo(id) {
  if (!PORTFOLIO_DATA.memos.some(m => m.id === id)) return;
  activeMemoId = id;
  window.location.hash = `#memos/${id}`;
}

function renderMemo(id) {
  const memo = PORTFOLIO_DATA.memos.find(m => m.id === id) || PORTFOLIO_DATA.memos[0];
  if (!memo) return;
  activeMemoId = memo.id;

  document.querySelectorAll('[data-memo-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.memoTab === memo.id);
  });

  const container = document.getElementById('memo-content');
  if (!container) return;

  container.innerHTML = `
    <div class="box p-6 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="font-mono-label text-xs uppercase tracking-wider text-[#666666]">${memo.sector}</span>
        <span class="font-mono-label text-xs px-2 py-0.5 border hairline text-[#666666]">${memo.status}</span>
      </div>
      <h2 class="text-xl font-semibold text-[#111111] tracking-tight mb-4">${memo.company}</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t hairline text-xs">
        <div>
          <div class="font-mono-label text-[11px] uppercase text-[#666666]">Date</div>
          <div class="text-[#666666] mt-0.5">${memo.date}</div>
        </div>
        <div>
          <div class="font-mono-label text-[11px] uppercase text-[#666666]">Author</div>
          <div class="text-[#111111] mt-0.5">Ruben Legrandjacques</div>
        </div>
        <div>
          <div class="font-mono-label text-[11px] uppercase text-[#666666]">Source</div>
          <div class="text-[#666666] mt-0.5">Personal IC Memo</div>
        </div>
      </div>
    </div>

    <div class="space-y-4">
      ${memo.sections.map(heading => `
        <section class="box-white p-5">
          <h3 class="text-sm font-semibold text-[#111111] mb-1.5">${heading}</h3>
          <p class="text-xs text-[#666666] italic">
            Ready for personal research, primary data, and investment analysis in <code>js/data.js</code>.
          </p>
        </section>
      `).join('')}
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
      <div style="font-family:monospace; font-size:10px; text-transform:uppercase;">Ruben Legrandjacques · Investment Memo Template</div>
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

// ---------- MARKET INTELLIGENCE & LIVE PUBLIC APIs ----------
function renderMarketOverview() {
  const sourcesEl = document.getElementById('market-sources');
  if (sourcesEl) {
    sourcesEl.innerHTML = PORTFOLIO_DATA.marketAnalysis.verifiedSources.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener" class="box p-4 block hover:border-[#111111] transition-colors">
        <div class="flex items-baseline justify-between gap-2 mb-1">
          <h3 class="text-sm font-semibold text-[#111111]">${s.title} ↗</h3>
          <span class="font-mono-label text-[11px] text-[#666666] shrink-0">${s.date}</span>
        </div>
        <p class="text-xs text-[#444444] leading-relaxed">${s.desc}</p>
      </a>
    `).join('');
  }

  renderFundingRounds();
}

function renderFundingRounds() {
  const tbody = document.getElementById('funding-rounds-body');
  if (!tbody) return;
  const query = (document.getElementById('funding-search')?.value || '').trim().toLowerCase();
  const rounds = PORTFOLIO_DATA.marketAnalysis.fundingRounds.filter(r => {
    return !query ||
      r.company.toLowerCase().includes(query) ||
      r.sector.toLowerCase().includes(query) ||
      r.investors.toLowerCase().includes(query);
  });

  if (rounds.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="p-6 text-center text-xs text-[#666666]">
          No manually logged funding rounds yet. Use the live feeds below for real-time updates, or add verified rounds in <code>js/data.js</code>.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = rounds.map(r => `
    <tr class="bg-white hover:bg-[#fafafa]">
      <td class="p-2.5 font-medium text-[#111111]">
        <a class="editorial-link" href="${r.url}" target="_blank" rel="noopener">${r.company}</a>
      </td>
      <td class="p-2.5 text-[#666666]">${r.sector}</td>
      <td class="p-2.5 font-mono-label text-[#111111]">${r.amount}</td>
      <td class="p-2.5 text-[#333333]">${r.investors}</td>
      <td class="p-2.5 font-mono-label text-[#666666]">${r.date}</td>
      <td class="p-2.5 text-[#666666]">
        <a class="editorial-link" href="${r.url}" target="_blank" rel="noopener">${r.source} ↗</a>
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
  const query = (overrideTerm || (input ? input.value : '') || 'digital health').trim();
  const ctEl = document.getElementById('ct-results');
  const epmcEl = document.getElementById('epmc-results');
  const fdaEl = document.getElementById('fda-results');
  const hnEl = document.getElementById('hn-results');
  const oaEl = document.getElementById('oa-results');
  const statusEl = document.getElementById('api-status');
  if (!ctEl || !epmcEl) return;

  if (statusEl) statusEl.textContent = `Refreshing live feeds for "${query}"...`;
  ctEl.innerHTML = `<p class="text-xs text-[#666666]">Fetching ClinicalTrials.gov...</p>`;
  epmcEl.innerHTML = `<p class="text-xs text-[#666666]">Fetching Europe PMC...</p>`;
  if (fdaEl) fdaEl.innerHTML = `<p class="text-xs text-[#666666]">Fetching openFDA...</p>`;
  if (hnEl) hnEl.innerHTML = `<p class="text-xs text-[#666666]">Fetching HN Algolia...</p>`;
  if (oaEl) oaEl.innerHTML = `<p class="text-xs text-[#666666]">Fetching OpenAlex...</p>`;

  const ctUrl = `https://clinicaltrials.gov/api/v2/studies?query.term=${encodeURIComponent(query)}&query.locn=France&filter.overallStatus=RECRUITING&pageSize=4&format=json`;
  const epmcUrl = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(query)}&format=json&pageSize=4&sort_date=y`;
  const fdaQuery = query.split(/\s+/)[0] || 'diagnostic';
  const fdaUrl = `https://api.fda.gov/device/510k.json?search=device_name:${encodeURIComponent(fdaQuery)}&sort=decision_date:desc&limit=4`;
  const hnUrl = `https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(query + ' startup OR venture OR biotech OR healthcare')}&tags=story&hitsPerPage=4`;
  const oaUrl = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&sort=publication_date:desc&per-page=4`;

  const [ctRes, epmcRes, fdaRes, hnRes, oaRes] = await Promise.allSettled([
    fetch(ctUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(epmcUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(fdaUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(hnUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
    fetch(oaUrl).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  ]);

  if (ctRes.status === 'fulfilled') {
    const studies = ctRes.value.studies || [];
    ctEl.innerHTML = studies.length ? studies.map(s => {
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
    }).join('') : `<p class="text-xs text-[#666666]">No recruiting French trials found for "${escapeHtml(query)}".</p>`;
  } else {
    ctEl.innerHTML = `<p class="text-xs text-[#666666]">ClinicalTrials.gov feed unavailable right now.</p>`;
  }

  if (epmcRes.status === 'fulfilled') {
    const results = epmcRes.value.resultList?.result || [];
    epmcEl.innerHTML = results.length ? results.map(r => {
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
    }).join('') : `<p class="text-xs text-[#666666]">No Europe PMC papers found for "${escapeHtml(query)}".</p>`;
  } else {
    epmcEl.innerHTML = `<p class="text-xs text-[#666666]">Europe PMC feed unavailable right now.</p>`;
  }

  if (fdaEl) {
    if (fdaRes.status === 'fulfilled') {
      const devices = fdaRes.value.results || [];
      fdaEl.innerHTML = devices.length ? devices.map(d => {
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
      }).join('') : `<p class="text-xs text-[#666666]">No recent FDA 510(k) clearances found for "${escapeHtml(fdaQuery)}".</p>`;
    } else {
      fdaEl.innerHTML = `<p class="text-xs text-[#666666]">No matching FDA 510(k) records or feed unavailable.</p>`;
    }
  }

  if (hnEl) {
    if (hnRes.status === 'fulfilled') {
      const hits = hnRes.value.hits || [];
      hnEl.innerHTML = hits.length ? hits.map(h => {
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
      }).join('') : `<p class="text-xs text-[#666666]">No recent stories found for "${escapeHtml(query)}".</p>`;
    } else {
      hnEl.innerHTML = `<p class="text-xs text-[#666666]">Startup news feed unavailable right now.</p>`;
    }
  }

  if (oaEl) {
    if (oaRes.status === 'fulfilled') {
      const works = oaRes.value.results || [];
      oaEl.innerHTML = works.length ? works.map(w => {
        const title = w.title || 'Untitled Research';
        const date = w.publication_date || w.publication_year || '';
        const source = w.primary_location?.source?.display_name || 'OpenAlex Index';
        const url = w.doi || w.id || 'https://openalex.org/';
        return `
          <div class="border-b hairline pb-2.5 last:border-b-0 last:pb-0">
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono-label text-[#666666]">
              <span>${escapeHtml(source)} · ${escapeHtml(date)}</span>
              <a class="editorial-link" href="${url}" target="_blank" rel="noopener">Work ↗</a>
            </div>
            <div class="text-xs font-medium text-[#111111] mt-0.5">${escapeHtml(title)}</div>
          </div>
        `;
      }).join('') : `<p class="text-xs text-[#666666]">No OpenAlex works found for "${escapeHtml(query)}".</p>`;
    } else {
      oaEl.innerHTML = `<p class="text-xs text-[#666666]">OpenAlex feed unavailable right now.</p>`;
    }
  }

  if (statusEl) {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    statusEl.textContent = `Live feeds synced at ${now} for "${query}" · Sources: ClinicalTrials.gov, Europe PMC, openFDA, HN Algolia, OpenAlex`;
  }
}

// ---------- SOURCING & MAP (CLEAN EMPTY PLACEHOLDERS) ----------
function renderSourcing() {
  const srcEl = document.getElementById('sourcing-list');
  if (!srcEl) return;

  if (!PORTFOLIO_DATA.sourcing || PORTFOLIO_DATA.sourcing.length === 0) {
    srcEl.innerHTML = `
      <div class="box p-6">
        <div class="font-mono-label text-xs uppercase text-[#666666] mb-1">Personal Deal Sourcing</div>
        <p class="text-sm text-[#333333] leading-relaxed">
          This section is intentionally kept clear of invented examples. As I meet founders and review early-stage companies, I will log my own sourcing notes, thesis rationale, and diligence questions here via <code>js/data.js</code>.
        </p>
      </div>
    `;
    return;
  }

  srcEl.innerHTML = PORTFOLIO_DATA.sourcing.map(s => `
    <div class="box p-5">
      <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <h3 class="text-base font-semibold text-[#111111]">${s.name}</h3>
        <span class="font-mono-label text-xs text-[#666666]">${s.stage}</span>
      </div>
      <div class="font-mono-label text-xs text-[#111111] mb-2">${s.fit}</div>
      <p class="text-sm text-[#222222] mb-2">${s.summary}</p>
    </div>
  `).join('');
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

  if (!PORTFOLIO_DATA.marketMap || PORTFOLIO_DATA.marketMap.length === 0) {
    grid.innerHTML = `
      <div class="box-white p-6 col-span-full">
        <div class="font-mono-label text-xs uppercase text-[#666666] mb-1">Ecosystem Map Placeholder</div>
        <p class="text-sm text-[#333333]">
          Empty workspace ready for startups I personally track across Ops AI, Diagnostics &amp; TechBio, Prevention, and Clinical Pathways.
        </p>
      </div>
    `;
    return;
  }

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
  return activeNoteCategory === 'All'
    ? PORTFOLIO_DATA.notes
    : PORTFOLIO_DATA.notes.filter(n => n.category === activeNoteCategory);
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
        <span>Entry ${n.order}</span>
        <span>${n.category}</span>
      </div>
      <div class="text-sm font-semibold text-[#111111] mt-1">${n.title}</div>
      <p class="text-xs text-[#666666] mt-1">${n.summary}</p>
    </button>
  `).join('');

  readerEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
      <span class="font-mono-label text-xs text-[#666666]">Entry ${current.order} · ${current.category}</span>
      <button type="button" onclick="copyNoteLink()" class="btn-outline px-2.5 py-1 text-[11px] font-mono-label">Copy Note Link</button>
    </div>
    <h2 class="text-xl font-semibold text-[#111111] mb-4">${current.title}</h2>
    <div class="text-sm text-[#222222] leading-relaxed">${current.body}</div>
  `;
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
        <p class="text-sm text-[#666666]">Biomedical Engineering &amp; Digital Health · Paris</p>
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
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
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

// ---------- BOOTSTRAP ----------
document.addEventListener('DOMContentLoaded', () => {
  initFundPersonalization();
  initBackToTop();
  renderBeliefs();
  renderMemo('memo-1');
  renderMarketOverview();
  renderSourcing();
  renderNotes();
  renderMarketMap();
  renderCV();
  runLiveHealthcareApis('digital health');
  handleHashChange();
  window.addEventListener('hashchange', handleHashChange);
});
