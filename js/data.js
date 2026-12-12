const PORTFOLIO_DATA = {
  emailEncoded: "bGVncmFuZGphY3F1ZXMucnViZW5AZ21haWwuY29t",
  get email() {
    return atob(this.emailEncoded);
  },
  linkedin: "https://www.linkedin.com/in/legrandjacques-ruben/",

  // Core Beliefs (Q&A) grounded in Ruben's stated background & perspective
  beliefsQA: [
    {
      id: "qa-1",
      tag: "Clinical Adoption",
      question: "Why does clinical adoption matter more than TAM at Seed?",
      answer: "A large market size on paper does not translate into hospital adoption if a product adds friction to a clinician's routine. Three extra clicks during a consultation are enough to stall usage, regardless of how big the top-down TAM looks.",
      takeaway: "Workflow fit comes before market spreadsheets."
    },
    {
      id: "qa-2",
      tag: "Hospital Ops vs. Diagnostic AI",
      question: "Why do hospitals often adopt time-saving operational software before autonomous diagnostic AI?",
      answer: "Operational tools that directly save staff time—such as front-desk workflow or bed-coordination software—have immediate, measurable ROI and lower clinical liability than autonomous diagnostic tools.",
      takeaway: "Time-saving operations clear procurement faster."
    },
    {
      id: "qa-3",
      tag: "Translational Science",
      question: "What draws you to translational science?",
      answer: "What interests me most is helping promising technologies move beyond university labs, cross the 'valley of death,' and become meaningful solutions for doctors and patients.",
      takeaway: "Bridging lab research and real-world care."
    },
    {
      id: "qa-4",
      tag: "European Reimbursement",
      question: "Why treat reimbursement as part of the product from Day 1 in Europe?",
      answer: "In European healthcare systems, pathways such as Art. 51, PECAN, HTNM, DiGA, mutuelles, or pharma Patient Support Programs determine whether a product can scale commercially. Waiting until Series A to design around payer rules creates structural bottlenecks.",
      takeaway: "Reimbursement shapes product architecture early."
    },
    {
      id: "qa-5",
      tag: "Diligence Mindset",
      question: "What did Junior ISEP and Vigie AI teach you about talking to founders?",
      answer: "Credibility in front of a CEO does not mean pretending to know everything. An analyst's real job is listening closely and asking simple, direct questions—why, how, who—that uncover operational bottlenecks.",
      takeaway: "Listen closely and ask simple, direct questions."
    }
  ],

  // Memos: clean empty structure ready for personal research & memos
  memos: [
    {
      id: "memo-1",
      tabLabel: "Memo 01 · [Template]",
      company: "[Company Name]",
      sector: "[Sector / Stage]",
      date: "[Date]",
      status: "Draft / Ready for content",
      sections: [
        "01. Summary & Why Now",
        "02. The Problem",
        "03. Science / Technology & Product",
        "04. Regulatory & Reimbursement Path",
        "05. Bottom-Up TAM / SAM / SOM",
        "06. Competitive Landscape",
        "07. Key Risks & Diligence Questions"
      ]
    },
    {
      id: "memo-2",
      tabLabel: "Memo 02 · [Template]",
      company: "[Company Name]",
      sector: "[Sector / Stage]",
      date: "[Date]",
      status: "Draft / Ready for content",
      sections: [
        "01. Summary & Why Now",
        "02. The Problem",
        "03. Science / Technology & Product",
        "04. Regulatory & Reimbursement Path",
        "05. Bottom-Up TAM / SAM / SOM",
        "06. Competitive Landscape",
        "07. Key Risks & Diligence Questions"
      ]
    },
    {
      id: "memo-3",
      tabLabel: "Memo 03 · [Template]",
      company: "[Company Name]",
      sector: "[Sector / Stage]",
      date: "[Date]",
      status: "Draft / Ready for content",
      sections: [
        "01. Summary & Why Now",
        "02. The Problem",
        "03. Science / Technology & Product",
        "04. Regulatory & Reimbursement Path",
        "05. Bottom-Up TAM / SAM / SOM",
        "06. Competitive Landscape",
        "07. Key Risks & Diligence Questions"
      ]
    }
  ],

  // Market Intelligence: verified public sources + empty tracker ready for user-added deals
  marketAnalysis: {
    fundingRounds: [],
    verifiedSources: [
      {
        title: "France Biotech — Panorama France HealthTech",
        date: "Annual Report",
        desc: "Official industry panorama tracking French Biotech, MedTech, and Digital Health fundraising, non-dilutive financing, and company density.",
        url: "https://www.france-biotech.fr/"
      },
      {
        title: "Dealroom — European HealthTech & Biotech Data",
        date: "Ongoing Tracker",
        desc: "European venture capital rounds, ecosystem valuations, and stage-by-stage capital trends across Digital Health and Life Sciences.",
        url: "https://dealroom.co/"
      },
      {
        title: "EUR-Lex — European Health Data Space (EHDS) & EU AI Act",
        date: "EU Official Journal",
        desc: "Primary legislative texts governing health data interoperability, secondary research access, and high-risk medical AI compliance in Europe.",
        url: "https://eur-lex.europa.eu/"
      },
      {
        title: "ClinicalTrials.gov & Europe PMC & openFDA",
        date: "Live Public APIs",
        desc: "Real-time clinical study registries, peer-reviewed biomedical publications, and FDA 510(k) device clearances queried directly below.",
        url: "https://clinicaltrials.gov/"
      }
    ],
    opportunities: []
  },

  // Sourcing: empty placeholders ready for Ruben's own deal sourcing & map
  sourcing: [],
  marketMap: [],

  // Notes & Thoughts: Ruben's authentic personal notes verbatim (light grammar/clarity only)
  notes: [
    {
      id: "conversations-alumni-founders",
      order: "01",
      category: "Conversations",
      title: "Conversations, Alumni & Founders",
      summary: "Documenting takeaways, advice, and real roadmaps from people building things.",
      body: `<p>I want to document and share the most interesting conversations I have with alumni, founders, investors, and people building things.</p>
             <p class="mt-3">There is so much to learn from people who have already taken the path you're considering. Their experiences, mistakes, decisions, and career roadmaps can be incredibly insightful.</p>
             <p class="mt-3">I'll share some of the most interesting takeaways, advice, conversations, and roadmaps I come across. Not just success stories, but also the difficult parts that people don't usually talk about.</p>`
    },
    {
      id: "risks-building-in-france",
      order: "02",
      category: "Ecosystem",
      title: "On Taking Risks & Building in France",
      summary: "Don't let the pace of an ecosystem dictate the pace of your own ambition.",
      body: `<p>Don't be intimidated by where you start.</p>
             <p class="mt-3">France can sometimes feel slow when it comes to doing business. Decision-making, networking, and fundraising can take time. Access to capital can be challenging, and things don't always move at the pace you'd expect.</p>
             <p class="mt-3">But is that necessarily a disadvantage? Maybe sometimes, maybe not.</p>
             <p class="mt-3">Every ecosystem has its own strengths and weaknesses. Rather than constantly comparing, understand how things work, identify opportunities, and learn how to navigate the environment you're in.</p>
             <p class="mt-3 font-medium text-[#111111]">Don't let the pace of an ecosystem dictate the pace of your own ambition.</p>`
    },
    {
      id: "on-building-something",
      order: "03",
      category: "Entrepreneurship",
      title: "On Building Something",
      summary: "An idea is only the starting point. Build, test, learn, and iterate.",
      body: `<p>An idea is only the starting point.</p>
             <p class="mt-3">If you're thinking about building a business, don't spend months wondering whether it's the perfect idea. Start exploring the problem, talk to potential customers, understand the market, and test whether people actually need what you're building.</p>
             <p class="mt-3 font-medium text-[#111111]">Think about:</p>
             <ul class="list-disc pl-5 mt-2 space-y-1.5">
               <li>What problem am I solving?</li>
               <li>Who genuinely needs this?</li>
               <li>Why hasn't it been solved properly yet?</li>
               <li>What would it take to build something valuable?</li>
               <li>Who should I talk to?</li>
               <li>What's the smallest step I can take today?</li>
             </ul>
             <p class="mt-3">Build, test, learn, and iterate.</p>`
    },
    {
      id: "success-and-self-accomplishment",
      order: "04",
      category: "Reflection",
      title: "On Success & Self-Accomplishment",
      summary: "Don't spend your entire life chasing someone else's definition of success.",
      body: `<p>What does being successful actually mean?</p>
             <p class="mt-3">Is it money, status, a prestigious job, or recognition from others?</p>
             <p class="mt-3">Or is it the feeling that you've genuinely accomplished something meaningful with your life?</p>
             <p class="mt-3">I increasingly think success is more about self-accomplishment: knowing that you challenged yourself, explored your potential, built something, met incredible people, and made the most of the opportunities you had.</p>
             <p class="mt-3 font-medium text-[#111111]">Don't spend your entire life chasing someone else's definition of success.</p>`
    },
    {
      id: "education-and-ai-era",
      order: "05",
      category: "AI & Education",
      title: "On Education & The AI Era",
      summary: "Don't just collect qualifications. Build capabilities.",
      body: `<p>Is school everything? I don't think so.</p>
             <p class="mt-3">Education is important, but I sometimes feel that traditional education doesn't always teach us the things that matter most in the real world.</p>
             <p class="mt-3">Especially now, with AI becoming capable of performing more and more technical tasks, the way we create value is changing incredibly fast.</p>
             <p class="mt-3">Knowledge is becoming more accessible. Information is everywhere. But knowing how to think, communicate, connect, and execute remains incredibly valuable.</p>
             <p class="mt-3 font-medium text-[#111111]">I believe the skills that will truly differentiate people are:</p>
             <ul class="list-disc pl-5 mt-2 space-y-1.5">
               <li><strong>Communication:</strong> Expressing ideas clearly and confidently.</li>
               <li><strong>Relationships:</strong> Building genuine connections and strong networks.</li>
               <li><strong>Critical thinking:</strong> Questioning information rather than blindly accepting it.</li>
               <li><strong>Initiative:</strong> Taking action instead of waiting for opportunities.</li>
               <li><strong>Adaptability:</strong> Learning quickly and navigating uncertainty.</li>
               <li><strong>Confidence:</strong> Believing in what you bring to the table and being willing to show it.</li>
               <li><strong>Execution:</strong> Turning ideas into something tangible.</li>
             </ul>
             <p class="mt-3">Don't just show people what you know. Show them your motivation, curiosity, ability to think, and willingness to make things happen.</p>
             <p class="mt-3">In a world where AI can do more and more, being able to work with people, understand problems, and take initiative will matter enormously.</p>
             <p class="mt-3 font-semibold text-[#111111]">Don't just collect qualifications. Build capabilities.</p>`
    }
  ],

  // CV: structured strictly from Ruben's verified background & credentials
  cv: {
    summary: "Completing a dual engineering degree in Biomedical Engineering and Digital Health at ISEP in collaboration with Université Paris Cité and Arts et Métiers (Paris). Spent 12 years growing up across the US, Japan, and South Korea before continuing studies in Prague and Paris. Experience in B2B SaaS sales at Vigie AI (Station F) and executive commercial leadership at Junior ISEP.",
    professional: [
      {
        role: "Business Development",
        org: "Vigie AI",
        location: "Station F, Paris",
        period: "B2B SaaS",
        metrics: ["End-to-end B2B sales cycle", "Outbound to close"],
        bullets: [
          "Ran full end-to-end B2B SaaS sales cycles from outbound prospecting and technical discovery calls to contract closure."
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
          "Executive Board leadership inside a Top 3 Junior-Enterprise in France (€245k annual turnover, 27 project managers).",
          "Personally scoped and signed €18k in client contracts."
        ]
      }
    ],
    projects: [
      {
        title: "Chronix Podcast",
        tag: "Media",
        metric: "Co-Host",
        desc: "Co-hosted podcast interviewing tech founders."
      },
      {
        title: "Prix de l'Innovation & IA Saint-Gobain",
        tag: "Award",
        metric: "Finalist",
        desc: "Finalist for the Saint-Gobain Innovation & AI Award."
      },
      {
        title: "Prix Alten du Meilleur Développement Commercial",
        tag: "Award",
        metric: "Finalist",
        desc: "Finalist for the Alten Best Commercial Development Award."
      }
    ],
    education: [
      {
        degree: "Dual Engineering Degree — Biomedical Engineering & Digital Health",
        school: "ISEP × Université Paris Cité / Arts et Métiers",
        location: "Paris, France",
        details: "Interdisciplinary engineering curriculum bridging biomedical science, electronics, AI, medicine, and digital health."
      },
      {
        degree: "International Upbringing & Academic Path",
        school: "Studies in Prague & Paris · 12 Years Abroad",
        location: "United States · Japan · South Korea",
        details: "Cross-cultural background across North America, East Asia, and Central/Western Europe."
      }
    ],
    skillsAndAchievements: [
      {
        group: "Languages",
        items: [
          "French (Native)",
          "English (Bilingual)",
          "Japanese (Currently learning)",
          "Arabic (Next on list)"
        ]
      },
      {
        group: "Athletics & Extracurriculars",
        items: [
          "President of school combat sports club (MMA / Brazilian Jiu-Jitsu)",
          "Former departmental climbing champion",
          "Competitive tournament chess player"
        ]
      }
    ]
  }
};
