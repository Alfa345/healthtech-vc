const PORTFOLIO_DATA = {
  emailEncoded: "bGVncmFuZGphY3F1ZXMucnViZW5AZ21haWwuY29t",
  get email() {
    return atob(this.emailEncoded);
  },

  memos: {
    annette: {
      id: "annette",
      tabLabel: "Memo #1: Annette (Seed · GLP-1)",
      tag: "Metabolic Care & GLP-1 Infrastructure",
      accent: "text-acc",
      verdict: "Strong Seed Watch / Proceed to Diligence",
      title: "Annette (annette.care) — Building Europe's Clinical Wrapper Around GLP-1 Therapies",
      meta: [
        { label: "Location", val: "Paris (Hexa HX24)" },
        { label: "Stage / Round", val: "€2M Seed (Dec 2025)" },
        { label: "Lead Backers", val: "Ring, Redstone, AFI, Clover" },
        { label: "Author", val: "Ruben Legrandjacques" }
      ],
      sections: [
        {
          heading: "1. Executive Summary & The \"Why Now\"",
          body: `<p>Annette is a Paris-based digital care platform delivering structured medical, nutritional, and behavioral follow-up for patients undergoing GLP-1 obesity treatment (Wegovy, Mounjaro). Incubated inside Hexa's HX24 cohort alongside CPTO Gwen Le Calvez and CEO FX Trancart (co-founder of Artsper), Annette targets Europe's fastest-growing chronic-care inflection point.</p>
                 <p class="mt-2">Why now? Real-world evidence shows <strong>84.4% of non-diabetic patients discontinue GLP-1 therapy within 24 months</strong>, resulting in rebound weight regain and muscle-mass loss. At launch, Annette reached <strong>1,000+ active patients with 90% 3-month retention and a +70 NPS</strong>.</p>`
        },
        {
          heading: "2. The Problem",
          body: `<p>Obesity affects ~18% of French adults (~10M people, with 48.8% overweight or obese per the 2024 OFÉO study). Primary care physicians lack 45 minutes per consultation to manage titration GI side effects, protein intake, resistance-training adherence, and behavioral coaching. Without structured follow-up, patients quit early or regain weight immediately post-cessation.</p>`
        },
        {
          heading: "3. Science, Technology & Product Moat",
          body: `<ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Multimodal Telemetry:</strong> Tracks physiological trajectories alongside subjective satiety, fatigue, and GI side-effect curves.</li>
                  <li><strong>Asynchronous Care Routing:</strong> Coordinates obesity-trained MDs, dietitians, and coaches inside one triage dashboard—maximizing patient-to-clinician leverage.</li>
                  <li><strong>European RWD Moat:</strong> Longitudinal adherence and titration tolerance data creates a high-value dataset for pharma partnerships.</li>
                 </ul>`
        },
        {
          heading: "4. Regulatory & Reimbursement Path",
          body: `<p>On <strong>June 15, 2026</strong>, France approved statutory Wegovy/Mounjaro reimbursement strictly for patients with <strong>BMI ≥ 40 (or ≥ 35 with comorbidities)</strong> initiated inside specialized CSO/CHU centers. Most patients remain out-of-pocket—validating Annette's Phase 1 non-prescribing private model (clean under French anti-Rx-ad rules and HDS hosting) before Phase 2 expansion into <em>mutuelles</em> and pharma Patient Support Programs (PSPs).</p>`
        }
      ],
      market: [
        { label: "TAM (EU5 Chronic Obesity)", val: "€18B+ / yr", desc: "~45M obese adults across FR, DE, UK, IT, ES × ~€400/yr digital care benchmark." },
        { label: "SAM (France GLP-1 Eligible)", val: "~€450M / yr", desc: "~750k–1M active French GLP-1 patients by 2028 × €50/mo ACV (€600/yr)." },
        { label: "SOM (3–4 Yr Target)", val: "€15M–€20M ARR", desc: "3.5%–4.5% of French SAM (~25k–33k active patients via DTC + first PSP/mutuelle deals)." }
      ],
      comps: [
        { name: "Oviva", geo: "CH / DE / UK", model: "DiGA / NHS Reimbursed", diff: "Late-stage incumbent focused on broad payer diabetes/obesity; slower UX velocity." },
        { name: "Yazen", geo: "Nordics / EU", model: "Subscription + Rx", diff: "Strong Nordic base; lacks local French physician-network density." },
        { name: "Holi", geo: "Poland (€3M Seed)", model: "GLP-1 Hybrid Clinic", diff: "Proves fragmented country-by-country clinical compliance moats across Europe." },
        { name: "Annette", geo: "France", model: "Clinical Companion", diff: "Built natively for French ethics/HDS rules; 90% 3-month retention.", highlight: true }
      ],
      verdictBox: {
        cls: "bg-acc-soft border-emerald-500/30",
        titleCls: "text-acc",
        items: [
          "<strong>Gross Margin Compression Risk:</strong> Human dietitian labor compresses SaaS multiples unless AI triage drives clinician-to-patient ratios above 150:1.",
          "<strong>Post-Medication Churn:</strong> If €200–€300/mo out-of-pocket drug costs trigger discontinuation, Annette must convert users into a lower-cost maintenance tier.",
          "<strong>Diligence Questions:</strong> (1) What is month-12 retention post-weight-plateau? (2) Share of revenue spent on clinical labor vs. software? (3) Active PSP pipeline with Novo Nordisk / Eli Lilly France?"
        ]
      }
    },

    encarta: {
      id: "encarta",
      tabLabel: "Memo #2: En Carta Diagnostics (TechBio)",
      tag: "Translational TechBio & Molecular Diagnostics",
      accent: "text-teal-400",
      verdict: "High-Conviction Translational Asset",
      title: "En Carta Diagnostics — Decentralizing PCR-Grade Diagnostics via Synthetic Biology",
      meta: [
        { label: "Location", val: "Paris Biotech Santé (Cochin)" },
        { label: "Stage / Round", val: "€5M Financing (July 2026)" },
        { label: "Backers", val: "Blue Forest, Ring, 50 Partners" },
        { label: "Author", val: "Ruben Legrandjacques" }
      ],
      sections: [
        {
          heading: "1. Executive Summary & The \"Why Now\"",
          body: `<p>En Carta Diagnostics solves one of translational science's hardest challenges: bringing central-lab PCR accuracy into 30-minute point-of-need and home tests using programmable synthetic biology. Founded in 2022 by Margot Karlikow (PhD, CTO) and Guillaume Horréard (CEO) from DARPA-funded research (Alex Green & Keith Pardee) and incubated at ESPCI PC'UP & 50 Partners Santé, En Carta closed <strong>€5M in July 2026</strong> (€3M equity + €2M Bpifrance) after winning <strong>FDA Breakthrough Device Designation (Jan 2026)</strong> and a <strong>€13M commercial deal with AAZ-LMB (May 2026)</strong>.</p>`
        },
        {
          heading: "2. The Problem",
          body: `<p>Infectious diagnostics remain trapped in a tradeoff: rapid lateral-flow antigen strips lack sensitivity, while lab PCR requires cold-chains and multi-day turnaround. In acute Lyme disease (<em>Borrelia</em>), standard antibody serology misses up to 50% of early infections because antibodies take weeks to appear—delaying antibiotics and risking chronic morbidity.</p>`
        },
        {
          heading: "3. Science, Technology & Industrial Moat",
          body: `<ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Cell-Free Freeze-Dried Synthetic Biology:</strong> Programmable RNA-sensing circuits embedded on shelf-stable matrices detect pathogen RNA directly without thermal cyclers.</li>
                  <li><strong>Fabless Manufacturing via Circum Medical:</strong> Scales hardware-light cartridges under ISO 13485 standards without burning VC equity on factories.</li>
                  <li><strong>Reprogrammable Platform:</strong> Swapping RNA sensor targets rapidly unlocks respiratory and STI panels post-clearance.</li>
                 </ul>`
        },
        {
          heading: "4. Regulatory & Commercialization Path",
          body: `<p>To bypass European IVDR notified-body bottlenecks, En Carta executed a smart dual-track strategy: securing <strong>FDA Breakthrough Device Designation</strong> (Jan 2026) alongside US (Boston) & EU (Poland) trials, while signing a <strong>€13M partnership with AAZ-LMB</strong> (French pharmacy self-test pioneer) to pre-wire European distribution for millions of rapid molecular STI tests.</p>`
        }
      ],
      market: [
        { label: "TAM (Decentralized POC DX)", val: "$12B+ / yr", desc: "Global point-of-care molecular infectious disease testing (STI, tick-borne, respiratory)." },
        { label: "SAM (US + EU Lyme & STI)", val: "~€1.4B / yr", desc: "~35M annual Lyme & STI molecular screenings across US/EU5 × €40 avg ASP." },
        { label: "SOM (Contracted + 4-Yr Ramp)", val: "€25M–€40M Rev", desc: "Anchored by €13M AAZ-LMB STI contract + US Lyme rollout post-FDA clearance." }
      ],
      comps: [
        { name: "Cepheid / BioMérieux", geo: "Global", model: "Benchtop PCR", diff: "$20k+ capital equipment; restricted to hospital/central labs." },
        { name: "Visby Medical", geo: "US", model: "Single-use PCR", diff: "Higher BOM/COGS; US clinic focus without European pharmacy partner like AAZ." },
        { name: "En Carta Diagnostics", geo: "FR / US", model: "Cell-free SynBio", diff: "Low-cost freeze-dried cartridges, FDA Breakthrough, €13M AAZ distribution.", highlight: true }
      ],
      verdictBox: {
        cls: "bg-teal-500/10 border-teal-500/30",
        titleCls: "text-teal-400",
        items: [
          "<strong>COGS at Volume Risk:</strong> Freeze-dried synthetic enzyme reagents must compress below €6/unit via Circum Medical to protect pharmacy retail margins.",
          "<strong>Clinical Sensitivity Thresholds:</strong> Lyme spirochetes circulate at ultra-low blood copy numbers—Boston/Poland trial readout is the primary value catalyst."
        ]
      }
    },

    oteo: {
      id: "oteo",
      tabLabel: "Memo #3: OTEO Care (Seed · Hospital Ops)",
      tag: "Hospital Capacity & HTNM Reimbursement",
      accent: "text-cyan-400",
      verdict: "High-ROI Hospital Infrastructure Play",
      title: "OTEO Care — Unlocking Surgical Bed Capacity via Hospital-to-Hotel Software",
      meta: [
        { label: "Location", val: "Annecy, France" },
        { label: "Stage / Round", val: "€1.2M Seed (Sept 2026)" },
        { label: "Backers", val: "makesense, 50 Partners Santé" },
        { label: "Author", val: "Ruben Legrandjacques" }
      ],
      sections: [
        {
          heading: "1. Executive Summary & The \"Why Now\"",
          body: `<p>Founded by Léa Jakubowicz and Elsa Kiefer, OTEO Care digitizes France's <em>Hébergement Temporaire Non Médicalisé (HTNM)</em>—shifting stable pre- and post-op patients out of €500–€5,000/night acute hospital beds into ~€80/night partner hotels. Backed by makesense seed II and <strong>50 Partners Santé</strong> (€1.2M Seed, Sept 2026), OTEO frees surgical throughput without hardware or MDR clinical trials.</p>`
        },
        {
          heading: "2. The Problem",
          body: `<p>CHUs and private clinics cancel high-margin surgeries daily because recovery beds are occupied by medically stable patients awaiting morning procedures or minor follow-ups. Today, ward nurses manually phone hotels and track eligibility on spreadsheets—leaving statutory HTNM budgets severely underutilized.</p>`
        },
        {
          heading: "3. Product & Operational Moat",
          body: `<ul class="list-disc pl-5 space-y-1.5">
                  <li><strong>Automated Eligibility Triage:</strong> Verifies clinical/geographic HTNM eligibility inside hospital workflows in &lt;2 minutes.</li>
                  <li><strong>Hotel Inventory & Assurance Maladie Billing:</strong> Aggregates compliant local hotel rooms and automates statutory billing documentation.</li>
                  <li><strong>Zero Physician Friction:</strong> Removes administrative burden from nursing coordinators rather than adding charting clicks.</li>
                 </ul>`
        },
        {
          heading: "4. Regulatory & Reimbursement Path",
          body: `<p>As administrative accommodation software, OTEO carries <strong>zero MDR Class IIa/IIb risk</strong> (requiring only strict HDS/GDPR compliance) while plugging directly into France's statutory Assurance Maladie HTNM reimbursement tariffs.</p>`
        }
      ],
      market: [
        { label: "TAM (FR Hospital Bed Nights)", val: "~€320M / yr", desc: "~4M eligible ambulatory/pre-post-op nights/yr × €80 HTNM tariff." },
        { label: "SAM (Private + Major CHUs)", val: "~€60M / yr", desc: "High-volume surgical networks (AP-HP, Ramsay, Elsan) via SaaS + take-rate." },
        { label: "SOM (3–4 Yr Target)", val: "€6M–€10M ARR", desc: "10%–15% penetration across major French & Benelux surgical hospital groups." }
      ],
      comps: [
        { name: "Manual Hospital Desk", geo: "France", model: "Phone + Excel", diff: "Slow, unscalable, wastes 30–45 min of nursing time per booking." },
        { name: "OTEO Care", geo: "France", model: "HTNM SaaS Platform", diff: "End-to-end eligibility, hotel network, and automated Assurance Maladie billing.", highlight: true }
      ],
      verdictBox: {
        cls: "bg-cyan-500/10 border-cyan-500/30",
        titleCls: "text-cyan-400",
        items: [
          "<strong>Public Procurement Drag:</strong> Public CHU tenders take 9–15 months; prioritizing private clinic groups (Ramsay, Elsan) compresses sales cycles.",
          "<strong>Revenue Quality:</strong> Ensure pricing captures recurring SaaS workflow fees rather than low-margin hospitality pass-through."
        ]
      }
    }
  },

  dispatches: {
    1: {
      tag: "Hospital Software & Reimbursement · 4 min read",
      accent: "text-acc",
      title: "France's 2026 Reimbursement Inflection: Article 51, HTNM & GLP-1 Limits",
      html: `<p>Selling digital health in Europe has historically been treated as a binary fight: either win national reimbursement or die in unpaid hospital pilots. Events in 2026 show the French market has matured into distinct, tactical revenue pathways.</p>
             <p>First, in February 2026, Lille-based cardiac telerehabilitation startup <strong>Ensweet</strong> converted its Article 51 pilot programs (<em>Walk Hop</em> and <em>Read'hy</em>) into permanent statutory Assurance Maladie coverage—proving clinical-outcome-backed digital therapeutics can cross into common law.</p>
             <p>Second, <strong>OTEO Care</strong> (€1.2M Seed, Sept 2026) demonstrates how administrative software can capture statutory <em>HTNM</em> hospital-hotel tariffs without waiting on MDR Class IIa clinical trials.</p>
             <p>Finally, when France approved statutory reimbursement for injectable GLP-1s (Wegovy, Mounjaro) in June 2026, access was restricted to BMI ≥ 40 (or ≥ 35 with comorbidities) via specialized CSO/CHU centers—leaving the vast majority of patients out-of-pocket and reinforcing why platforms like <strong>Annette</strong> build private + PSP commercial resilience from Day 1.</p>`
    },
    2: {
      tag: "Mega-Rounds & Healthcare AI · 4 min read",
      accent: "text-teal-400",
      title: "Deconstructing Vocca's $20M Series A: Why Voice Agents Beat Generic Scribes",
      html: `<p>In October 2026, Paris-based <strong>Vocca</strong> closed a $20M Series A led by Norrsken VC alongside Heal Capital, Speedinvest, and Firstminute—scaling to 1M+ patient phone calls per month across 15,000 practitioners and Rothschild Hospital.</p>
             <p>From an engineering perspective, why did front-desk voice infrastructure scale faster inside European hospitals than clinical scribes? Two reasons:</p>
             <p>1. <strong>Zero Clinician Behavior Change:</strong> Physicians don't have to toggle a mic or edit AI summaries—patient inbound phone lines were already overflowing.</p>
             <p>2. <strong>Deterministic Guardrails Over Raw LLMs:</strong> Vocca isolates the conversational LLM from a deterministic specialty-specific scheduling rules engine, preventing hallucinated bookings and earning rapid IT sign-off across 300-doctor hospitals.</p>`
    },
    3: {
      tag: "FDA Approvals & EU MDR · 4 min read",
      accent: "text-cyan-400",
      title: "FDA Breakthrough vs. EU MDR Class IIa/IIb: 2026 Regulatory Strategy",
      html: `<p>EU MDR (2017/745) remains the steepest moat—and timeline trap—for European MedTech founders. Wound-monitoring AI startup <strong>Pixacare</strong> navigated nearly four years of regulatory validation with DNV before earning CE Class IIa clearance for <em>WoundTrack II</em> in 2026.</p>
             <p>Smart early-stage founders hedge notified-body queues in two ways: either securing a lower-friction triage positioning inside community distribution (<strong>Huvy</strong>'s CE Class IIb dermatology triage in PharmaVie pharmacies) or pursuing parallel <strong>FDA Breakthrough Device Designation</strong> (as <strong>En Carta Diagnostics</strong> achieved in Jan 2026) to unlock fast-track US commercialization while EU IVDR dossiers process.</p>`
    }
  },

  marketMap: [
    { cat: "ops", tag: "Ambient AI", stage: "Series B+", name: "Nabla", desc: "Ambient AI copilot structuring clinical notes inside EHRs.", accent: "text-acc" },
    { cat: "ops", tag: "Voice Agent", stage: "$20M Series A", name: "Vocca", desc: "1M+ patient phone calls/mo across Rothschild Hospital & 15k MDs (Norrsken, Heal, Speedinvest).", accent: "text-acc" },
    { cat: "ops", tag: "Hospital Ops", stage: "€1.2M Seed", name: "OTEO Care", desc: "HTNM hospital-hotel software backed by 50 Partners Santé & makesense.", accent: "text-acc" },
    { cat: "diag", tag: "Surgical AI", stage: "50 Partners", name: "Surge (PreCyte)", desc: "Immune profiling predicting post-operative surgical complications.", accent: "text-teal-400" },
    { cat: "diag", tag: "Home Molecular DX", stage: "€5M · FDA", name: "En Carta Diagnostics", desc: "30-min synthetic biology home PCR tests; FDA Breakthrough & 50 Partners backed.", accent: "text-teal-400" },
    { cat: "diag", tag: "Dermatology AI", stage: "CE IIb", name: "Huvy", desc: "Melanoma risk-triage AI in pharmacies (14k+ patients, 96% sensitivity).", accent: "text-teal-400" },
    { cat: "diag", tag: "Neuro Digital Twin", stage: "$5.5M Early", name: "GeodAIsics", desc: "BrainGML-AD 3D MRI screening deployed with Vidi radiology network.", accent: "text-teal-400" },
    { cat: "diag", tag: "Antivirals Bio", stage: "€500k Pre-Seed", name: "Astremiha Therapeutics", desc: "Inserm / Cochin spinout developing host-directed broad-spectrum antivirals.", accent: "text-teal-400" },
    { cat: "prev", tag: "GLP-1 Companion", stage: "€2M Seed", name: "Annette", desc: "Hexa-born medical & nutritional GLP-1 care platform (Ring, Redstone, AFI).", accent: "text-cyan-400" },
    { cat: "prev", tag: "Biomarkers", stage: "Seed", name: "Lucis", desc: "110+ preventive blood biomarkers reviewed by AI and physicians.", accent: "text-cyan-400" },
    { cat: "reimb", tag: "Telerehab", stage: "Stat. Reimb.", name: "Ensweet", desc: "Graduated from Article 51 pilots into statutory Assurance Maladie coverage (Feb 2026).", accent: "text-purple-400" },
    { cat: "reimb", tag: "Wound AI", stage: "CE IIa · Elaia", name: "Pixacare", desc: "WoundTrack II deployed across 70+ hospitals; backed by Elaia, Bpifrance & 50 Partners.", accent: "text-purple-400" }
  ],

  sourcing: [
    {
      badge: "Startup #1 · €500k Pre-Seed",
      badgeCls: "bg-acc-soft text-acc",
      loc: "Paris Biotech Santé (Inserm Spinout)",
      name: "Astremiha Therapeutics",
      what: "Built on 15 years of Inserm academic research (Mireille Laforge, Pierre Gressens) and 3 patents, Astremiha develops host-directed, broad-spectrum antiviral small molecules designed to penetrate deep viral reservoirs—targeting HIV persistence and Long COVID.",
      whyNow: "Raised just €500k in initial pre-seed angel + Bpifrance funding. Host-directed antivirals sidestep viral mutation resistance while tackling post-acute viral syndromes with zero approved drugs.",
      fund: "Kurma Partners / Sofinnova Partners",
      fundColor: "text-acc",
      rationale: "Classic Paris Biotech Santé academic gem prior to institutional Seed pricing. Entering at Seed gives Kurma/Sofinnova IP-creation governance before Phase I/IIa milestones re-rate valuation 4–5x.",
      q1: "Confirm PK/PD CNS reservoir penetration & IND-enabling tox budget."
    },
    {
      badge: "Startup #2 · Pre-Institutional Scale-Up",
      badgeCls: "bg-teal-500/15 text-teal-400",
      loc: "La Rochelle · Télécom SudParis Founders",
      name: "Huvy (huvy.fr)",
      what: "Europe's first CE Class IIb certified medical device AI for melanoma and skin-lesion risk triage, built specifically to deploy inside community pharmacies and primary-care clinics.",
      whyNow: "Screened 14,000+ patients across 30+ PharmaVie pharmacies and 300+ clinicians, backed by 5 CHU Nantes clinical studies (96% sensitivity, 72% specificity) and PharmagoraPlus 2026 Innovation Award—prior to large institutional Series A capital.",
      fund: "Karista / Elaia",
      fundColor: "text-teal-400",
      rationale: "Huvy already cleared Europe's hardest bottleneck (MDR Class IIb certification + real pharmacy traction) without mega-dilution. Institutional capital today scales pharmacy rollouts into Germany & UK.",
      q1: "Audit pharmacy monthly active scan retention & dermatologist referral conversion."
    },
    {
      badge: "Startup #3 · €1.2M Early Seed",
      badgeCls: "bg-cyan-500/15 text-cyan-400",
      loc: "Annecy, France (Sept 2026)",
      name: "OTEO Care",
      what: "B2B hospital capacity software orchestrating Hébergement Temporaire Non Médicalisé (HTNM)—shifting stable pre/post-op patients out of €500–€5,000/night acute hospital beds into ~€80/night partner hotels.",
      whyNow: "Raised initial €1.2M Seed (Sept 2026) led by makesense seed II and 50 Partners Santé, capturing France's statutory Assurance Maladie HTNM reimbursement framework with zero MDR regulatory drag.",
      fund: "Heal Capital / Speedinvest Health",
      fundColor: "text-cyan-400",
      rationale: "Once OTEO proves repeatable surgical-throughput ROI across French private clinics and CHUs, pan-European hospital ops funds (Heal Capital in DACH, Speedinvest across Europe) can back cross-border Series A expansion.",
      q1: "Separate software SaaS net margin from gross hotel-booking pass-through."
    }
  ]
};