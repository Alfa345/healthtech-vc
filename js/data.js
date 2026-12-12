const PORTFOLIO_DATA = {
  emailEncoded: "bGVncmFuZGphY3F1ZXMucnViZW5AZ21haWwuY29t",
  get email() {
    return atob(this.emailEncoded);
  },
  linkedin: "https://www.linkedin.com/in/legrandjacques-ruben/",

  beliefsQA: [
    {
      id: "qa-1",
      tag: "Adoption vs. TAM",
      question: "Why do you care more about clinical adoption than a €10B TAM at Seed?",
      answer: "Because a €10B TAM means nothing if a nurse or physician has to click three extra times during a 12-minute consultation. In healthcare, distribution and workflow friction—not market size—kill Seed startups. Before sizing upside, I ask: how many minutes per shift does this subtract, who holds the operational budget, and can it ship without a 14-month hospital IT committee?",
      takeaway: "Underwrite workflow subtraction before market spreadsheets."
    },
    {
      id: "qa-2",
      tag: "Hospital Budgets",
      question: "Why do hospitals buy unsexy ops software before autonomous diagnostic AI?",
      answer: "European hospitals are squeezed by staffing shortages and administrative backlog. Front-desk voice agents (Vocca) and bed-flow orchestration (OTEO Care) plug immediate revenue and capacity leaks in weeks. Autonomous diagnostic AI, by contrast, faces 3–4 year MDR Class IIa/IIb queues, clinical liability ambiguity, and slower procurement.",
      takeaway: "Deterministic ops SaaS clears ROI hurdles fastest."
    },
    {
      id: "qa-3",
      tag: "Translational Science",
      question: "What actually happens in the 'valley of death' between a university lab and a hospital ward?",
      answer: "Europe produces extraordinary science inside Inserm, CNRS, and CHU labs, yet brilliant IP stalls between TRL 4 and clinical validation. Crossing that gap requires early investors who can speak peer-to-peer with researchers while mapping ISO 13485 fabless manufacturing (like En Carta + Circum Medical), US vs. EU regulatory sequencing, and non-dilutive Bpifrance/EU leverage.",
      takeaway: "Technical fluency turns lab spinouts into clinical products."
    },
    {
      id: "qa-4",
      tag: "Reimbursement",
      question: "Why is European reimbursement part of the product from Day 1—not a Series A problem?",
      answer: "You cannot bolt on Art. 51, PECAN, HTNM, DiGA, mutuelles, or pharma Patient Support Programs after raising a Series A. The strongest European founders design their v1 endpoints, HDS hosting, and unit economics around real payer mechanics from day one—or deliberately build inside already-codified tariffs like HTNM.",
      takeaway: "Payer architecture is product architecture."
    },
    {
      id: "qa-5",
      tag: "Founder Diligence",
      question: "What did B2B sales at Station F and Junior ISEP teach you about evaluating founders?",
      answer: "Running full B2B sales cycles at Vigie AI and scoping €18k of client contracts at Junior ISEP taught me that credibility isn't pretending to know everything in front of a CEO. An analyst's real edge is listening closely and asking the simple, uncomfortable questions—why, how, who pays—that expose operational bottlenecks early.",
      takeaway: "Simple, direct questions uncover operational truth."
    }
  ],

  scorecardPresets: {
    annette: { w1: 17, w2: 16, w3: 19, w4: 13, w5: 13 },
    encarta: { w1: 16, w2: 18, w3: 20, w4: 19, w5: 12 },
    oteo: { w1: 18, w2: 19, w3: 22, w4: 12, w5: 13 },
    trap: { w1: 7, w2: 8, w3: 7, w4: 11, w5: 6 }
  },

  memos: {
    annette: {
      id: "annette",
      tabLabel: "01 / Annette · GLP-1",
      tag: "Metabolic Care & GLP-1 Infrastructure",
      verdict: "Strong Seed Watch · Proceed to Diligence",
      title: "Annette (annette.care) — Europe's Clinical Wrapper Around GLP-1 Therapies",
      meta: [
        { label: "HQ", val: "Paris (Hexa HX24)" },
        { label: "Round", val: "€2M Seed (Dec 2025)" },
        { label: "Investors", val: "Ring Capital, Redstone, AFI Ventures, Clover VC" },
        { label: "Analyst", val: "Ruben Legrandjacques" }
      ],
      sections: [
        {
          heading: "01. Executive Summary & Why Now",
          body: `<p>Annette (<a class="editorial-link" href="https://annette.care" target="_blank" rel="noopener">annette.care</a>) is a Paris-based digital care platform delivering structured medical, nutritional, and behavioral follow-up for patients on GLP-1 obesity therapies (Wegovy, Mounjaro). Incubated inside Hexa's HX24 cohort with CPTO Gwen Le Calvez and CEO FX Trancart (co-founder of Artsper), Annette targets Europe's fastest-growing chronic-care inflection point.</p>
                 <p class="mt-3">Why now? Real-world evidence shows <strong>84.4% of non-diabetic patients discontinue GLP-1 therapy within 24 months</strong>, driving weight rebound and lean muscle-mass loss. At launch, Annette reached <strong>1,000+ active patients with 90% 3-month retention and a +70 NPS</strong>.</p>`
        },
        {
          heading: "02. The Problem",
          body: `<p>Obesity affects <strong>18% of French adults</strong>, with <strong>48.8% overweight or obese</strong> (OFÉO 2024). Primary care physicians lack 45 minutes per visit to coach patients through titration GI side effects, protein targets, resistance training, and behavioral habits. Without a structured clinical wrapper, patients drop off early or regain weight as soon as they stop dosing.</p>`
        },
        {
          heading: "03. Science, Technology & Product Moat",
          body: `<ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Multimodal Telemetry:</strong> Combines weight and physiological trajectories with structured satiety, fatigue, and GI tolerance tracking.</li>
                  <li><strong>Asynchronous Care Routing:</strong> Coordinates obesity-trained MDs, dietitians, and behavioral coaches in one triage workflow—maximizing patient-to-clinician leverage.</li>
                  <li><strong>European RWD Moat:</strong> Longitudinal adherence and titration tolerance data creates a proprietary European dataset valuable to pharma partners.</li>
                 </ul>`
        },
        {
          heading: "04. Regulatory & Reimbursement Path",
          body: `<p>On <strong>June 15, 2026</strong>, France restricted statutory Wegovy/Mounjaro reimbursement strictly to patients with <strong>BMI ≥ 40 (or ≥ 35 with comorbidities)</strong> initiated inside specialized CSO/CHU hospital centers. The vast majority of patients remain out-of-pocket—validating Annette's Phase 1 non-prescribing private model (compliant with French anti-Rx-advertising rules and HDS hosting) before Phase 2 expansion into <em>mutuelles</em> and pharma Patient Support Programs (PSPs).</p>`
        }
      ],
      market: [
        { label: "TAM · EU5 Obesity", val: "€18B+ / yr", desc: "~45M obese adults across FR, DE, UK, IT, ES × ~€400/yr digital care benchmark." },
        { label: "SAM · France GLP-1", val: "~€450M / yr", desc: "~750k–1M active French GLP-1 patients by 2028 × €50/mo ACV (€600/yr)." },
        { label: "SOM · 3–4 Yr Target", val: "€15M–€20M ARR", desc: "3.5%–4.5% of French SAM (~25k–33k active patients via DTC + PSP/mutuelles)." }
      ],
      comps: [
        { name: "Oviva", geo: "CH / DE / UK", model: "DiGA / NHS", diff: "Late-stage incumbent focused on broad payer diabetes/obesity; slower UX velocity." },
        { name: "Yazen", geo: "Nordics / EU", model: "Sub + Rx", diff: "Strong Nordic footprint; lacks local French physician-network density." },
        { name: "Holi", geo: "Poland (€3M)", model: "Hybrid Clinic", diff: "Demonstrates country-by-country clinical compliance moats across Europe." },
        { name: "Annette", geo: "France", model: "Companion", diff: "Built natively for French ethics/HDS rules; 90% 3-month retention, +70 NPS.", highlight: true }
      ],
      verdictItems: [
        "<strong>Gross Margin Compression Risk:</strong> Human dietitian labor compresses software multiples unless AI triage pushes clinician-to-patient ratios above 150:1.",
        "<strong>Post-Medication Churn:</strong> If €200–€300/mo out-of-pocket drug costs trigger discontinuation, Annette must retain users on a lower-cost maintenance tier.",
        "<strong>Diligence Questions:</strong> (1) What is month-12 retention post-weight-plateau? (2) Share of revenue spent on clinical labor vs. software? (3) Active PSP pipeline with Novo Nordisk / Eli Lilly France?"
      ]
    },

    encarta: {
      id: "encarta",
      tabLabel: "02 / En Carta · TechBio",
      tag: "Translational TechBio & Molecular Diagnostics",
      verdict: "High-Conviction Translational Asset",
      title: "En Carta Diagnostics — Decentralizing PCR-Grade Diagnostics via Synthetic Biology",
      meta: [
        { label: "HQ", val: "Paris Biotech Santé (Cochin)" },
        { label: "Round", val: "€5M Financing (July 2026)" },
        { label: "Investors", val: "Blue Forest, Ring, 50 Partners Health, Bpifrance" },
        { label: "Analyst", val: "Ruben Legrandjacques" }
      ],
      sections: [
        {
          heading: "01. Executive Summary & Why Now",
          body: `<p>En Carta Diagnostics bridges one of translational science's hardest gaps: delivering central-lab PCR accuracy in 30-minute point-of-care and home tests using programmable synthetic biology. Founded by <strong>Margot Karlikow (PhD)</strong> and <strong>Guillaume Horréard</strong> from DARPA-funded research origins and incubated at ESPCI PC'UP, Paris Biotech Santé (Cochin), and 50 Partners Santé, En Carta closed <strong>€5M in July 2026</strong> (Blue Forest, Ring, 50 Partners Health, Bpifrance) following an <strong>FDA Breakthrough Device Designation (Jan 2026)</strong> and a <strong>€13M AAZ-LMB partnership (May 2026)</strong>.</p>`
        },
        {
          heading: "02. The Problem",
          body: `<p>Infectious diagnostics remain stuck in a binary tradeoff: rapid lateral-flow antigen strips lack sensitivity, while lab PCR requires cold-chains, expensive thermocyclers, and multi-day turnaround. In acute Lyme disease (<em>Borrelia</em>), standard antibody serology misses up to 50% of early infections because antibodies take weeks to appear—delaying antibiotics and risking chronic morbidity.</p>`
        },
        {
          heading: "03. Science, Technology & Manufacturing Moat",
          body: `<ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Cell-Free Freeze-Dried Synthetic Biology:</strong> Toehold-switch RNA sensors freeze-dried onto paper/microfluidic cartridges stay shelf-stable at room temperature without cold-chain logistics.</li>
                  <li><strong>30-Minute Molecular Readout:</strong> Isothermal amplification + programmable RNA circuits deliver PCR-level sensitivity and specificity at the point of need.</li>
                  <li><strong>Fabless ISO 13485 Scale-Up:</strong> Partnered with <strong>Circum Medical</strong> for fabless ISO 13485 manufacturing, avoiding heavy cleanroom CapEx while running clinical trials in <strong>Boston and Poland</strong>.</li>
                 </ul>`
        },
        {
          heading: "04. Regulatory & Commercial Path",
          body: `<p>En Carta de-risked both regulatory and commercial fronts in 2026: <strong>FDA Breakthrough Device Designation (Jan 2026)</strong> accelerates US Lyme/<em>Borrelia</em> review, while the <strong>€13M AAZ-LMB commercial partnership (May 2026)</strong> provides immediate European pharmacy distribution for rapid STI self-tests—generating non-dilutive revenue while IVDR Class C/D dossiers progress.</p>`
        }
      ],
      market: [
        { label: "TAM · Global POC Molecular", val: "$12B+ / yr", desc: "Global decentralized infectious disease molecular diagnostics (STI, tick-borne, respiratory)." },
        { label: "SAM · US/EU Lyme + STI POC", val: "~€950M / yr", desc: "~12M annual Lyme & high-priority STI POC tests across US & EU5 at ~€25–€40 ASP." },
        { label: "SOM · 3–4 Yr Target", val: "€18M–€25M Rev", desc: "Anchored by €13M AAZ-LMB STI rollout + US Lyme launch post-FDA clearance." }
      ],
      comps: [
        { name: "Cepheid / BioMérieux", geo: "Global", model: "Lab / Hospital POC", diff: "Gold-standard PCR accuracy, but requires $20k+ instruments and hospital lab infrastructure." },
        { name: "Visby Medical", geo: "US", model: "Single-use PCR", diff: "Instrument-free STI PCR, but high COGS per cartridge and cold/power constraints." },
        { name: "En Carta Diagnostics", geo: "Paris / Boston", model: "Cell-Free SynBio", diff: "Room-temp freeze-dried cartridges, 30-min readout, fabless ISO 13485 + €13M AAZ deal.", highlight: true }
      ],
      verdictItems: [
        "<strong>Cartridge COGS & Yield at Scale:</strong> Freeze-dried cell-free lysates must maintain batch-to-batch stability and <€5–€7 COGS under Circum Medical contract manufacturing.",
        "<strong>IVDR Bottleneck in Europe:</strong> EU IVDR Notified Body queues can stretch 18–24 months; US FDA Breakthrough path should lead commercial timeline.",
        "<strong>Diligence Questions:</strong> (1) Sensitivity/specificity interim readouts from Boston & Poland Lyme cohorts? (2) Minimum volume commitments inside the €13M AAZ-LMB contract? (3) Shelf-life stability data at 25°C/37°C?"
      ]
    },

    oteo: {
      id: "oteo",
      tabLabel: "03 / OTEO Care · Ops",
      tag: "Hospital Bed Arbitrage & HTNM Software",
      verdict: "Capital-Efficient Ops Winner",
      title: "OTEO Care — Turning €80 Hotel Beds Into Acute Hospital Capacity",
      meta: [
        { label: "HQ", val: "Annecy, France" },
        { label: "Round", val: "€1.2M Seed (Sept 2026)" },
        { label: "Investors", val: "makesense seed II, 50 Partners Santé, BADGE, Bpifrance" },
        { label: "Analyst", val: "Ruben Legrandjacques" }
      ],
      sections: [
        {
          heading: "01. Executive Summary & Why Now",
          body: `<p>OTEO Care (founded by <strong>Léa Jakubowicz</strong> and <strong>Elsa Kiefer</strong> in Annecy) builds operational software powering <em>Hébergement Temporaire Non Médicalisé</em> (HTNM)—moving clinically stable pre-op and post-op patients out of €500–€5,000/night acute hospital beds into ~€80/night partner hotels. In <strong>September 2026</strong>, OTEO raised <strong>€1.2M Seed</strong> from makesense seed II, 50 Partners Santé, BADGE, and Bpifrance.</p>
                 <p class="mt-3">Why now? French hospitals face chronic bed-blocking while HTNM is already codified under statutory <strong>Assurance Maladie</strong> tariffs—meaning hospitals get paid to free up surgical beds without waiting on a new reimbursement law.</p>`
        },
        {
          heading: "02. The Problem",
          body: `<p>Up to 15–20% of acute surgical and medical bed-days are occupied by patients who are clinically stable (no IVs, no acute monitoring) but live too far from the hospital for early-morning admission or safe same-day discharge. Manually coordinating patient eligibility, partner hotels, transport, and CPAM billing via phone and spreadsheets breaks down in busy care units.</p>`
        },
        {
          heading: "03. Product & Workflow Wedge",
          body: `<ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Zero MDR Device Risk:</strong> Pure administrative, eligibility, booking, and billing orchestration software—no medical device classification delay.</li>
                  <li><strong>Unit Economics Arbitrage:</strong> Replaces €500–€5,000/night acute bed opportunity cost with ~€80/night hotel stays, unlocking surgical throughput (DRG/GHS revenue) for hospitals.</li>
                  <li><strong>End-to-End CPAM Reconciliation:</strong> Automates statutory HTNM eligibility checks, hotel inventory allocation, and Assurance Maladie tariff claims.</li>
                 </ul>`
        },
        {
          heading: "04. Regulatory & Reimbursement Path",
          body: `<p>Unlike digital therapeutics (PECAN) or diagnostic AI (MDR Class IIa/IIb), OTEO Care operates inside an <strong>already-reimbursed French statutory framework (HTNM)</strong>. Procurement sells directly to hospital COO/DAF and surgical department heads on hard bed-capacity ROI—bypassing clinical trial delays.</p>`
        }
      ],
      market: [
        { label: "TAM · EU Ambulatory Shift", val: "€2.5B+ / yr", desc: "Hospital-to-hotel & peri-operative step-down orchestration across EU hospital networks." },
        { label: "SAM · France HTNM", val: "~€180M / yr", desc: "~3,000 French public & private hospitals/clinics eligible for HTNM bed-flow automation." },
        { label: "SOM · 3–4 Yr Target", val: "€8M–€12M ARR", desc: "150–200 hospital groups × €50k–€60k ACV (SaaS + per-stay orchestration)." }
      ],
      comps: [
        { name: "Manual Hospital Desk", geo: "France", model: "Excel / Phone", diff: "Status quo; fails to scale beyond a handful of stays per month due to nurse/admin burden." },
        { name: "Hospital-at-Home (HAD)", geo: "France / EU", model: "Clinical Care", diff: "High clinical staffing cost for acute home care; OTEO targets non-medicalized ambulatory stays." },
        { name: "OTEO Care", geo: "Annecy, FR", model: "HTNM SaaS", diff: "Zero MDR risk, statutory Assurance Maladie tariff already live, €500–€5k vs ~€80 bed arbitrage.", highlight: true }
      ],
      verdictItems: [
        "<strong>Hospital Procurement Cycle:</strong> Public CHU/GHT tenders can take 6–12 months; private clinic groups (Ramsay, Elsan) must anchor near-term ARR velocity.",
        "<strong>Low Technical Barrier to Entry:</strong> Defensibility relies on deep EHR/DPI integration, hospital-by-hospital workflow lock-in, and curated hotel network density.",
        "<strong>Diligence Questions:</strong> (1) Public vs. private clinic revenue mix? (2) Average stays orchestrated per hospital per month after 6 months? (3) Net take-rate / SaaS ACV per site?"
      ]
    }
  },

  marketAnalysis: {
    fundingRounds: [
      {
        company: "Vocca",
        sector: "Hospital Ops AI",
        stage: "Series A",
        amount: "$20.0M",
        investors: "Norrsken, Heal Capital, Speedinvest",
        date: "Oct 2026",
        source: "VC Dispatch / Ecosystem Tracker",
        url: "#notes/voice-vs-scribes",
        internal: true
      },
      {
        company: "OTEO Care",
        sector: "Hospital Ops / HTNM",
        stage: "Seed",
        amount: "€1.2M",
        investors: "makesense seed II, 50 Partners Santé, BADGE, Bpifrance",
        date: "Sep 2026",
        source: "IC Memo & Deal Tracker",
        url: "#memos/oteo",
        internal: true
      },
      {
        company: "En Carta Diagnostics",
        sector: "TechBio / Diagnostics",
        stage: "Seed+",
        amount: "€5.0M",
        investors: "Blue Forest, Ring Capital, 50 Partners Health, Bpifrance",
        date: "Jul 2026",
        source: "IC Memo & Deal Tracker",
        url: "#memos/encarta",
        internal: true
      },
      {
        company: "Annette",
        sector: "GLP-1 & Metabolic Care",
        stage: "Seed",
        amount: "€2.0M",
        investors: "Ring Capital, Redstone, AFI Ventures, Clover VC",
        date: "Dec 2025",
        source: "Annette Official / IC Memo",
        url: "https://annette.care",
        internal: false
      },
      {
        company: "Astremiha Therapeutics",
        sector: "Translational Biotech",
        stage: "Pre-Seed",
        amount: "€500k",
        investors: "Inserm / Paris Biotech Santé ecosystem",
        date: "2026",
        source: "Sourcing Watchlist",
        url: "#sourcing",
        internal: true
      },
      {
        company: "Huvy",
        sector: "Dermatology AI (CE IIb)",
        stage: "Seed",
        amount: "Pharmacy Rollout",
        investors: "PharmaVie / CHU Nantes clinical partners",
        date: "2026",
        source: "Sourcing Watchlist",
        url: "#sourcing",
        internal: true
      }
    ],
    pillars: [
      {
        title: "01. Market Size & Capital Flows (2025–2026)",
        sourceLabel: "France Biotech Panorama 2026 · Dealroom Health Report",
        sourceDate: "Published 2026 / Oct 2026",
        sourceUrl: "https://www.france-biotech.fr/",
        secondaryUrl: "https://dealroom.co/",
        points: [
          "<strong>France Biotech Panorama 2026:</strong> ~2,800 HealthTech/Biotech companies in France; <strong>€2.3B raised in 2025</strong> including <strong>€1B+ in VC (+15% YoY)</strong>, ranking <strong>#2 in Europe</strong>.",
          "<strong>Capital Bifurcation:</strong> 41% of French firms report cash-flow strain, 58% relied on Bpifrance/EU non-dilutive funding, and average fundraising takes <strong>10 months</strong>.",
          "<strong>Dealroom (Oct 2026):</strong> $703B European health ecosystem value, $13.9B annual VC pace; <strong>$100M+ mega-rounds up +25%</strong> while <strong>sub-$15M rounds fell -26%</strong>."
        ]
      },
      {
        title: "02. VC Investment Trends & Emerging Tech",
        sourceLabel: "Dealroom Oct 2026 · France Biotech",
        sourceDate: "Published Oct 2026",
        sourceUrl: "https://dealroom.co/",
        points: [
          "<strong>AI Share Doubling:</strong> AI captured <strong>48% of European health VC in Jan–Sep 2026</strong> (up from 22% in 2025).",
          "<strong>French AI & TechBio Density:</strong> <strong>116 French Health AI startups</strong> and <strong>48 French TechBio firms</strong> (€1.06B cumulative equity).",
          "<strong>Active Ecosystem Leaders:</strong> Nabla, Vocca, Doctolib, Resilience, Owkin, Surge, En Carta, Annette, OTEO Care, Pixacare, Ensweet — backed by Kurma, Sofinnova, Elaia, Karista, 50 Partners Santé, Ring Capital, Bpifrance, Heal Capital, and Speedinvest."
        ]
      },
      {
        title: "03. Regulatory Developments (2026–2028)",
        sourceLabel: "EUR-Lex (Reg. 2025/327 & 2026/1744) · Assurance Maladie",
        sourceDate: "Effective 2026–2029",
        sourceUrl: "https://eur-lex.europa.eu/",
        points: [
          "<strong>EHDS (Reg. 2025/327):</strong> Oct 2026 implementing acts, <strong>March 26, 2027</strong> general application, and <strong>March 26, 2029</strong> primary & secondary data-use rules.",
          "<strong>EU AI Act (Reg. 2026/1744):</strong> Aug 2026 transparency obligations, <strong>Dec 2, 2027</strong> Annex III high-risk systems, and <strong>Aug 2, 2028</strong> Annex I MDR/IVDR medical devices.",
          "<strong>French Reimbursement Shifts:</strong> Ensweet Art. 51 graduation (Feb 2026), statutory HTNM hospital-hotel tariffs, PECAN fast-track, and June 15, 2026 GLP-1 reimbursement limits."
        ]
      },
      {
        title: "04. Market Gaps & Investment Opportunities",
        sourceLabel: "Ruben's Thesis Synthesis",
        sourceDate: "Updated Dec 12, 2026",
        sourceUrl: "#beliefs",
        points: [
          "<strong>Structural Friction:</strong> Fragmented EU27 national reimbursement and 3–4 year MDR Class IIa/IIb validation queues starve unaligned startups.",
          "<strong>High-Conviction Seed Gaps:</strong> (1) EHDS FHIR interoperability middleware ahead of March 2027; (2) Deterministic hospital ops SaaS (voice, bed flow); (3) Pharmacy-triage Class IIb AI; (4) Compliant GLP-1 adherence wrappers."
        ]
      }
    ],
    opportunities: [
      {
        title: "EHDS FHIR Middleware & Interoperability",
        horizon: "2026–2027 Catalyst",
        gap: "Hospitals and EHRs face mandatory European Health Data Space compliance starting March 26, 2027, yet legacy hospital stacks lack clean FHIR pipelines.",
        angle: "B2B developer/infra tools reducing hospital IT integration from 12 months to days."
      },
      {
        title: "Deterministic Hospital Ops SaaS",
        horizon: "Immediate ROI",
        gap: "20–30% missed front-desk calls and acute beds blocked by non-medicalized stays cost hospitals millions while avoiding MDR device classification.",
        angle: "Software tied directly to existing tariffs (HTNM) or measurable staffing hours saved (Vocca, OTEO Care)."
      },
      {
        title: "GLP-1 Adherence & Retention Infrastructure",
        horizon: "2026–2028 Wave",
        gap: "84.4% of non-diabetic patients discontinue GLP-1s within 24 months, and June 2026 French rules keep most patients out-of-pocket.",
        angle: "Clinical nutrition/behavioral wrappers combining HDS compliance, >150:1 clinician leverage, and pharma PSP partnerships."
      },
      {
        title: "Fabless Lab-to-Clinic TechBio",
        horizon: "US-First / EU-Cashflow",
        gap: "EU IVDR queues delay European launches while cell-free synbio & causal AI unlock rapid decentralized diagnostics.",
        angle: "Pair FDA Breakthrough speed with EU contract manufacturing (ISO 13485) and commercial partnerships (En Carta model)."
      }
    ]
  },

  sourcing: [
    {
      id: "astremiha",
      name: "Astremiha Therapeutics",
      stage: "€500k Pre-Seed · Inserm / Paris Biotech Santé",
      fit: "Fund Fit: Kurma Partners / Sofinnova Partners",
      summary: "Built on 15 years of Inserm academic research and 3 patents, Astremiha develops host-directed antivirals targeting HIV reservoirs and Long COVID.",
      thesis: "Host-directed mechanisms reduce viral escape risk compared to direct-acting antivirals. Needs specialized translational biotech syndication (Kurma / Sofinnova) plus Bpifrance i-Lab/Deeptech leverage to reach IND-enabling milestones.",
      risk: "Long preclinical-to-Phase I capital intensity; requires strict biomarker-guided patient stratification in Long COVID."
    },
    {
      id: "huvy",
      name: "Huvy",
      stage: "Seed · CE Class IIb Melanoma Triage AI",
      fit: "Fund Fit: Karista / Elaia",
      summary: "CE Class IIb melanoma triage AI deployed in PharmaVie pharmacies, with 14,000+ patients screened and 96% sensitivity across 5 CHU Nantes clinical studies.",
      thesis: "Solves France's 6-to-9 month dermatology wait times by turning community pharmacies into clinically validated triage nodes—with CE Class IIb already cleared.",
      risk: "Pharmacy staff adoption and per-scan unit economics outside temporary regional screening grants."
    },
    {
      id: "oteo-src",
      name: "OTEO Care",
      stage: "€1.2M Early Seed · Annecy",
      fit: "Fund Fit: Heal Capital / Speedinvest Health",
      summary: "HTNM software orchestrating hospital-to-hotel stays, replacing €500–€5,000/night acute beds with ~€80/night partner hotels under Assurance Maladie tariffs.",
      thesis: "Zero MDR regulatory risk and immediate hospital surgical capacity ROI. Ideal Pan-European expansion candidate for Heal Capital or Speedinvest Health at Series A.",
      risk: "Public hospital tender timelines vs. faster private clinic group rollouts."
    }
  ],

  notes: [
    {
      id: "uncomfortable-questions",
      date: "2026-12-10",
      dateLabel: "Dec 10, 2026",
      category: "VC",
      readTime: "2 min",
      title: "Why simple, uncomfortable questions beat technical jargon in founder meetings",
      summary: "A lesson from scoping €18k of engineering contracts at Junior ISEP and selling SaaS at Station F.",
      body: `<p>Early in my commercial work at Junior ISEP and Vigie AI, I thought sounding credible meant matching every acronym in the room. It doesn't. Founders immediately spot when an analyst is performing expertise.</p>
             <p class="mt-3">What actually earns respect—and reveals whether a business works—is asking plain questions: <em>Who loses money if this isn't bought this quarter? How many clicks does a nurse add to use this? Why won't the hospital IT director stall this for 18 months?</em> The simplest questions expose the real bottlenecks.</p>`
    },
    {
      id: "reimbursement-2026",
      date: "2026-11-18",
      dateLabel: "Nov 18, 2026",
      category: "Healthcare",
      readTime: "3 min",
      title: "France's 2026 Reimbursement Shift: Why tariff-native startups outperformed",
      summary: "Ensweet's Art. 51 graduation, OTEO's HTNM wedge, and June 2026 GLP-1 restrictions drew a sharp line across French HealthTech.",
      body: `<p>2026 separated startups waiting on hypothetical future reimbursement from startups shipping inside existing statutory pathways. In <strong>February 2026</strong>, <strong>Ensweet</strong> proved Art. 51 experiments can graduate into durable reimbursement for cardiac tele-rehabilitation—after years of evidence generation.</p>
             <p class="mt-3">Meanwhile, <strong>OTEO Care</strong> bypassed clinical reimbursement delays by building directly on codified <strong>HTNM</strong> hospital-hotel tariffs, and on <strong>June 15, 2026</strong>, France's decision to restrict GLP-1 reimbursement to <strong>BMI ≥ 40 (or ≥ 35 with comorbidities)</strong> via CSO/CHU centers validated <strong>Annette's</strong> private-pay + pharma PSP roadmap.</p>`
    },
    {
      id: "voice-vs-scribes",
      date: "2026-10-29",
      dateLabel: "Oct 29, 2026",
      category: "Tech",
      readTime: "2 min",
      title: "Why Voice Agents (Vocca) Won Hospitals Before Ambient Scribes",
      summary: "Vocca's $20M Series A (Norrsken/Heal/Speedinvest) shows why deterministic front-desk guardrails beat open-ended clinical AI.",
      body: `<p>In <strong>October 2026</strong>, Paris-based <strong>Vocca</strong> raised a <strong>$20M Series A</strong> backed by Norrsken, Heal Capital, and Speedinvest—handling <strong>1M+ patient calls/month</strong> including deployments at <strong>Rothschild Hospital</strong>.</p>
             <p class="mt-3">Front-desk voice AI closed hospital budgets faster than ambient scribes for two reasons: missed calls are an immediate, measurable patient-access leak, and Vocca wraps LLMs inside <strong>deterministic guardrails</strong> for scheduling and routing—avoiding diagnostic liability and MDR Class IIa queues.</p>`
    },
    {
      id: "fda-vs-mdr",
      date: "2026-10-04",
      dateLabel: "Oct 04, 2026",
      category: "Healthcare",
      readTime: "3 min",
      title: "FDA Breakthrough vs. EU MDR in 2026: Regulatory sequencing as capital strategy",
      summary: "Comparing Pixacare's ~4-year CE Class IIa validation, Huvy's Class IIb clearance, and En Carta's FDA Breakthrough path.",
      body: `<p>European MedTech and TechBio founders increasingly treat regulatory sequencing as a core capital-allocation weapon. <strong>Pixacare</strong> spent roughly <strong>4 years</strong> navigating CE Class IIa wound-care validation, while <strong>Huvy</strong> earned <strong>CE Class IIb</strong> across 5 CHU Nantes studies before scaling in PharmaVie pharmacies.</p>
             <p class="mt-3">By contrast, <strong>En Carta Diagnostics</strong> secured <strong>FDA Breakthrough Device Designation (Jan 2026)</strong> for Lyme/<em>Borrelia</em> alongside a €13M European commercial STI partnership with AAZ-LMB—pairing US regulatory speed with EU commercial cash flow.</p>`
    },
    {
      id: "station-f-outbound",
      date: "2026-09-14",
      dateLabel: "Sep 14, 2026",
      category: "Entrepreneurship",
      readTime: "2 min",
      title: "What cold outbound at Station F taught me about VC sourcing",
      summary: "Prospecting B2B buyers and interviewing founders on Chronix Podcast built the exact muscle needed for thesis-driven sourcing.",
      body: `<p>Cold outbound at Vigie AI taught me how to turn a vague hypothesis into a 3-sentence email that earns a 15-minute call with a busy operator. That same discipline applies directly to Seed sourcing: reading clinical trials or Inserm patents, spotting a real inflection point, and reaching a researcher before a round is widely shopped.</p>`
    }
  ],

  marketMap: [
    { name: "Nabla", cat: "Ops AI", stage: "Series B+", desc: "Ambient clinical AI assistant cutting physician charting time across US & EU care systems." },
    { name: "Vocca", cat: "Ops AI", stage: "$20M Series A (Oct 2026)", desc: "Deterministic hospital voice agents handling 1M+ calls/mo (Rothschild Hospital)." },
    { name: "OTEO Care", cat: "Ops AI", stage: "€1.2M Seed (Sept 2026)", desc: "HTNM hospital-to-hotel bed-arbitrage software under Assurance Maladie tariffs." },
    { name: "Surge", cat: "Diagnostics & TechBio", stage: "Series A", desc: "Immunology-driven precision medicine predicting post-surgical complications." },
    { name: "En Carta Diagnostics", cat: "Diagnostics & TechBio", stage: "€5M (July 2026)", desc: "30-min freeze-dried synthetic biology molecular POC tests; FDA Breakthrough." },
    { name: "Huvy", cat: "Art. 51 / CE", stage: "Seed · CE Class IIb", desc: "Melanoma triage AI in PharmaVie pharmacies (14k+ patients, 96% sensitivity)." },
    { name: "GeodAIsics", cat: "Diagnostics & TechBio", stage: "Early Stage", desc: "Causal AI platform for drug discovery and target validation." },
    { name: "Astremiha Therapeutics", cat: "Diagnostics & TechBio", stage: "€500k Pre-Seed", desc: "Inserm spinout developing host-directed antivirals for HIV & Long COVID." },
    { name: "Annette", cat: "GLP-1 & Prevention", stage: "€2M Seed (Dec 2025)", desc: "GLP-1 clinical, nutritional & behavioral companion (90% 3-mo retention, +70 NPS)." },
    { name: "Lucis", cat: "GLP-1 & Prevention", stage: "Seed", desc: "Preventive biomarker diagnostics & longitudinal longevity health platform." },
    { name: "Ensweet", cat: "Art. 51 / CE", stage: "Art. 51 Graduated (Feb 2026)", desc: "Reimbursed digital cardiac tele-rehabilitation graduating from French Art. 51." },
    { name: "Pixacare", cat: "Art. 51 / CE", stage: "CE Class IIa", desc: "Clinical wound-care imaging & measurement platform (~4-yr CE IIa validation)." }
  ],

  cv: {
    summary: "Dual-degree Biomedical Engineering & e-Health student (ISEP × Université Paris Cité / Arts et Métiers) combining end-to-end B2B SaaS sales execution at Vigie AI (Station F) and executive commercial leadership at Junior ISEP. Raised 12 years abroad (USA, Japan, South Korea); native French and bilingual English.",
    professional: [
      {
        role: "Business Development",
        org: "Vigie AI",
        location: "Station F, Paris",
        period: "B2B SaaS",
        metrics: ["Full-cycle outbound → close", "Technical discovery"],
        bullets: [
          "Executed end-to-end B2B SaaS sales cycles from cold outbound prospecting and technical discovery calls to contract closure.",
          "Partnered closely with founding leadership at Station F on ICP qualification, pricing feedback, and objection handling."
        ]
      }
    ],
    entrepreneurship: [
      {
        role: "Executive Board & Commercial Leadership",
        org: "Junior ISEP (Junior-Enterprise)",
        location: "Paris",
        period: "Top 3 in France",
        metrics: ["€245k annual turnover", "27 project managers", "€18k personally signed"],
        bullets: [
          "Helped steer one of France's Top 3 Junior-Enterprises (€245k annual revenue across 27 project managers).",
          "Personally scoped, priced, and signed €18k in client engineering contracts from initial discovery to delivery sign-off.",
          "Built commercial processes and mentored project managers on client qualification and enterprise scoping."
        ]
      }
    ],
    projects: [
      {
        title: "Chronix Podcast",
        tag: "Media & Ecosystem",
        metric: "Co-Host",
        desc: "Co-hosted founder and operator interviews unpacking technical GTM, fundraising lessons, and early-stage execution."
      },
      {
        title: "Prix de l'Innovation & IA Saint-Gobain",
        tag: "National Competition",
        metric: "Finalist",
        desc: "Selected as finalist for applied AI and innovation scoping under Junior ISEP's engineering portfolio."
      },
      {
        title: "Prix Alten du Meilleur Développement Commercial",
        tag: "Commercial Excellence",
        metric: "Finalist",
        desc: "Recognized nationally among French Junior-Enterprises for structured B2B commercial development and contract conversion."
      },
      {
        title: "Healthcare VC Diligence & Market Intelligence Desk",
        tag: "Portfolio Engineering",
        metric: "Live Tools",
        desc: "Built full-stack static diligence models (unit economics, round dilution math, 3 IC memos) and live API scanners over ClinicalTrials.gov, Europe PMC, and openFDA."
      }
    ],
    education: [
      {
        degree: "Dual Engineering Degree in Biomedical Engineering & e-Health",
        school: "ISEP × Université Paris Cité / Arts et Métiers",
        location: "Paris, France",
        details: "Focused on medical imaging, bioinformatics, health data interoperability (FHIR/EHDS), regulatory affairs (MDR/IVDR), and clinical systems engineering."
      },
      {
        degree: "International Academic & Cultural Background",
        school: "Studies in Prague & Paris · 12 Years Living Abroad",
        location: "USA · Japan · South Korea",
        details: "Cross-cultural fluency across North American, East Asian, and European healthcare and technology ecosystems."
      }
    ],
    skillsAndAchievements: [
      {
        group: "VC & Healthcare Diligence",
        items: [
          "Regulatory & Payer Frameworks: EU MDR/IVDR, FDA Breakthrough, Art. 51, HTNM, PECAN, EHDS, EU AI Act",
          "Financial Modeling: Bottom-up TAM/SAM/SOM, LTV:CAC, CAC payback, entry/exit dilution math",
          "Primary Sourcing: ClinicalTrials.gov, Europe PMC, openFDA, CNRS/Inserm lab spinout evaluation"
        ]
      },
      {
        group: "Languages & Athletics",
        items: [
          "Languages: French (Native), English (Bilingual)",
          "Combat Sports: President of school combat sports club (MMA / Brazilian Jiu-Jitsu)",
          "Competitive Discipline: Former departmental climbing champion · Competitive tournament chess player"
        ]
      }
    ]
  },

  vcDesk: {
    asOf: "Simulated €50M European HealthTech Seed Fund · as of Dec 12, 2026",
    ticker: [
      { sym: "ANNT", mult: "1.80x", delta: "▲ 0.15", route: "#memos/annette" },
      { sym: "ENCR", mult: "2.40x", delta: "▲ 0.30", route: "#memos/encarta" },
      { sym: "OTEO", mult: "1.50x", delta: "▲ 0.10", route: "#memos/oteo" },
      { sym: "VOCC", mult: "3.10x", delta: "▲ 0.25", route: "#sourcing" },
      { sym: "HUVY", mult: "1.60x", delta: "▲ 0.05", route: "#sourcing" },
      { sym: "ASTR", mult: "1.20x", delta: "— 0.00", route: "#sourcing" },
      { sym: "ENSW", mult: "1.90x", delta: "▲ 0.20", route: "#sourcing" },
      { sym: "PIXA", mult: "1.40x", delta: "▼ 0.05", route: "#sourcing" }
    ],
    kpis: [
      { label: "Fund size", val: "€50.0M" },
      { label: "Called", val: "€32.0M" },
      { label: "Distributed", val: "€6.4M" },
      { label: "Value held", val: "€48.0M" },
      { label: "TVPI", val: "1.70x" },
      { label: "DPI", val: "0.20x" }
    ],
    multiplesSeries: [
      { q: "Q1 24", tvpi: 1.00, dpi: 0.00 },
      { q: "Q3 24", tvpi: 1.12, dpi: 0.00 },
      { q: "Q1 25", tvpi: 1.24, dpi: 0.05 },
      { q: "Q3 25", tvpi: 1.38, dpi: 0.08 },
      { q: "Q1 26", tvpi: 1.52, dpi: 0.12 },
      { q: "Q3 26", tvpi: 1.64, dpi: 0.16 },
      { q: "Q4 26", tvpi: 1.70, dpi: 0.20 }
    ],
    dealFlow: [
      { company: "En Carta Diagnostics", sector: "TechBio / Dx", stage: "Seed+", raise: 5.0, pre: 18.0, dilution: 21.7, status: "Term sheet", link: "#memos/encarta" },
      { company: "Annette", sector: "GLP-1 Care", stage: "Seed", raise: 2.0, pre: 8.0, dilution: 20.0, status: "Term sheet", link: "#memos/annette" },
      { company: "OTEO Care", sector: "Hospital Ops", stage: "Seed", raise: 1.2, pre: 5.0, dilution: 19.4, status: "Diligence", link: "#memos/oteo" },
      { company: "Huvy", sector: "CE IIb AI", stage: "Seed", raise: 2.5, pre: 10.0, dilution: 20.0, status: "Diligence", link: "#sourcing" },
      { company: "Astremiha Therapeutics", sector: "Antivirals", stage: "Pre-seed", raise: 0.5, pre: 2.5, dilution: 16.7, status: "Diligence", link: "#sourcing" },
      { company: "Lucis", sector: "Prevention", stage: "Seed", raise: 3.0, pre: 12.0, dilution: 20.0, status: "Diligence", link: "#sourcing" },
      { company: "GeodAIsics", sector: "TechBio AI", stage: "Pre-seed", raise: 1.5, pre: 6.5, dilution: 18.8, status: "Screening", link: "#sourcing" },
      { company: "Pixacare", sector: "CE IIa MedTech", stage: "Seed+", raise: 4.0, pre: 16.0, dilution: 20.0, status: "Screening", link: "#sourcing" },
      { company: "Ensweet", sector: "Art. 51 Rehab", stage: "Series A", raise: 7.0, pre: 28.0, dilution: 20.0, status: "Screening", link: "#sourcing" },
      { company: "Vocca", sector: "Voice AI", stage: "Series A", raise: 18.5, pre: 75.0, dilution: 19.8, status: "Passed", link: "#sourcing" },
      { company: "Surge", sector: "Precision Med", stage: "Series A", raise: 12.0, pre: 48.0, dilution: 20.0, status: "Passed", link: "#sourcing" },
      { company: "Nabla", sector: "Clinical AI", stage: "Series B+", raise: 24.0, pre: 140.0, dilution: 14.6, status: "Passed", link: "#sourcing" }
    ],
    portfolio: [
      { company: "Vocca (model)", sector: "Voice AI", entry: "Seed, Q2 2024", cost: 2.5, value: 7.75, mult: 3.10 },
      { company: "En Carta (model)", sector: "TechBio / Dx", entry: "Pre-seed, Q4 2023", cost: 2.0, value: 4.80, mult: 2.40 },
      { company: "Ensweet (model)", sector: "Art. 51", entry: "Seed, Q1 2023", cost: 3.0, value: 5.70, mult: 1.90 },
      { company: "Annette (model)", sector: "GLP-1 Care", entry: "Seed, Q4 2025", cost: 2.0, value: 3.60, mult: 1.80 },
      { company: "Huvy (model)", sector: "CE IIb AI", entry: "Seed, Q3 2024", cost: 2.5, value: 4.00, mult: 1.60 },
      { company: "OTEO Care (model)", sector: "Hospital Ops", entry: "Seed, Q3 2026", cost: 1.2, value: 1.80, mult: 1.50 },
      { company: "Pixacare (model)", sector: "CE IIa MedTech", entry: "Seed, Q2 2023", cost: 3.0, value: 4.20, mult: 1.40 },
      { company: "Astremiha (model)", sector: "Antivirals", entry: "Pre-seed, Q1 2026", cost: 1.5, value: 1.80, mult: 1.20 }
    ],
    deskNotes: [
      { date: "Oct 2026", text: "Vocca closed $20M Series A (Norrsken, Heal, Speedinvest) at 1M+ monthly calls; Rothschild deployment validates deterministic front-desk voice AI." },
      { date: "Sep 2026", text: "OTEO Care raised €1.2M Seed. Zero MDR delay + statutory Assurance Maladie HTNM tariffs clear immediate hospital capacity ROI." },
      { date: "Jul 2026", text: "En Carta Diagnostics closed €5M financing following Jan 2026 FDA Breakthrough (Lyme) and May 2026 €13M AAZ-LMB STI deal." },
      { date: "Jun 2026", text: "France restricted Wegovy/Mounjaro reimbursement (BMI ≥ 40 or ≥ 35 w/ comorbidities via CSO/CHU). Validates Annette's non-prescribing private + PSP wedge." }
    ]
  }
};
