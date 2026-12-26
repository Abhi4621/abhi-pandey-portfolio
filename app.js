/* ==========================================================================
   ABHI PANDEY — AUTHENTIC EDITORIAL PORTFOLIO
   Real data & imagery from LinkedIn + 14-page Enrichmentors strategy deck
   + portfolio PDF + verified resume links.
   ========================================================================== */

(() => {
  'use strict';

  const fmtINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

  const LI = {
    enrichmentors: ['assets/linkedin/logo_enrichmentors.jpg', 'https://media.licdn.com/dms/image/v2/C4E0BAQFsXP0ubtv_nQ/company-logo_100_100/company-logo_100_100/0/1630620769386/enrichmentors_logo?e=1799280000&v=beta&t=sWfCMvRZoKz7t_ZNyFRj4nH5N_B_HaQL86j3cSx9dPU'],
    pearlthoughts: ['assets/linkedin/logo_pearlthoughts.jpg', 'https://media.licdn.com/dms/image/v2/C510BAQFI-yOEGFDYvA/company-logo_100_100/company-logo_100_100/0/1630609108830?e=1799280000&v=beta&t=a-5XHL28H-UrpoQYq7yAucR2eXrTp2_5NxaohF5U79Y'],
    vit: ['assets/linkedin/logo_vit.jpg', 'https://media.licdn.com/dms/image/v2/D560BAQH0u0StCXmEkg/company-logo_100_100/company-logo_100_100/0/1732705890200/vellore_institute_of_technology_logo?e=1799280000&v=beta&t=z-uIh7PajSuAImP4fAYWUEY0kqYS_fTWkM7j9mXhpok'],
    vitronix: ['assets/linkedin/logo_vitronix.jpg', 'https://media.licdn.com/dms/image/v2/D560BAQGRE_7ByFkKvw/company-logo_100_100/company-logo_100_100/0/1720692662318?e=1799280000&v=beta&t=Cvstgfg3c6JGQ-Xa3J9Gna1rsWozSVyCTIBE4l_D5mY'],
    iima: ['assets/linkedin/logo_iima.jpg', 'https://media.licdn.com/dms/image/v2/D4D0BAQEM7igMMa_i9w/company-logo_100_100/company-logo_100_100/0/1667468152053/iimahmedabad_logo?e=1799280000&v=beta&t=xV-QBnvBmCisvnyymej5cygxMfOouQdaIiR2B_FA_EQ'],
    spglobal: ['assets/linkedin/logo_spglobal.jpg', 'https://media.licdn.com/dms/image/v2/D560BAQGsSDl3sEy6CA/company-logo_100_100/company-logo_100_100/0/1719809750305/spglobal_logo?e=1799280000&v=beta&t=340bvKaUuXTW5sKaaK1RfVicH7jMqo5rIxnuHWc751k'],
    tata: ['assets/linkedin/logo_tata.jpg', 'https://media.licdn.com/dms/image/v2/C4D0BAQE5Yf8PnWgE7Q/company-logo_100_100/company-logo_100_100/0/1660714926525/tata_group_logo?e=1799280000&v=beta&t=u8xD0MDYGDWxtWq5WljjdPqfoihRKHo5ErXgmctBq4k'],
    iiitdm: ['assets/linkedin/logo_iiitdm.jpg', 'https://media.licdn.com/dms/image/v2/C560BAQEql5vxRsMP2Q/company-logo_100_100/company-logo_100_100/0/1631342666481?e=1799280000&v=beta&t=rZMRMjVfnPVzcn-UEsc_eA7VvL8n2gB-5mFsHIUKHzE'],
    oracle: ['assets/linkedin/logo_oracle.jpg', 'https://media.licdn.com/dms/image/v2/D4E0BAQHYCgYovUuPtQ/company-logo_100_100/company-logo_100_100/0/1665755678957/oracle_logo?e=1799280000&v=beta&t=YRUnHTQ7Q70f8IT8ZETvmqkK7s_-dnIkbbEeeOrXmgo']
  };

  function imgTag(pair, alt, fallbackText = '') {
    if (!pair) return fallbackText;
    return `<img src="${pair[1]}" alt="${alt}" loading="lazy" onerror="if(!this.dataset.triedLocal){this.dataset.triedLocal='1';this.src='${pair[0]}';}else{this.parentElement.textContent='${fallbackText}';}" />`;
  }

  /* ---------- PROJECTS ---------- */
  const PROJECTS = [
    {
      id: 'riskpulse',
      title: 'RiskPulse — AI Financial Risk Intelligence',
      category: 'AI & Engineering',
      date: 'Oct 2026 – Present',
      realImg: ['assets/riskpulse-dashboard.png', 'assets/riskpulse-dashboard.png'],
      tagline: 'FinBERT + XLM-R NLP pipeline analyzing 11,520 financial news articles, generating 3,107 risk signals (0.851 macro-F1), and running portfolio stress tests.',
      tags: ['FinBERT', 'XLM-R', 'FastAPI', 'React', 'FinTech'],
      liveUrl: 'https://vit-bhopal-abhi-pandey-s-p-crisil-h.vercel.app',
      github: 'https://github.com/Abhi4621/VIT-Bhopal-Abhi-Pandey-S-P-Crisil-hackathon',
      problem: 'Analysts struggle to monitor high-volume financial news and quantify downside exposure on portfolios in real time.',
      decisions: [
        'Built a multilingual NLP pipeline using FinBERT & XLM-R for sentiment analysis, event classification, and risk scoring.',
        'Processed 11,520 financial articles and generated 3,107 risk signals at a 0.851 macro-F1 score.',
        'Shipped FastAPI endpoints, a React + TypeScript executive dashboard (5 charts), and portfolio stress-test simulations.'
      ],
      outcome: 'Semifinalist at Code to Connect: S&P Global & CRISIL Hackathon 2026 (2,000+ registrations).',
      highlights: [
        { label: 'Articles', value: '11,520' },
        { label: 'Risk Signals', value: '3,107' },
        { label: 'Macro-F1', value: '0.851' }
      ],
      mockHtml: `
        <div class="proj-visual proj-visual-dark">
          <div class="mock-top"><span>RISKPULSE · EXECUTIVE</span><span style="color:#34d399">LIVE</span></div>
          <div class="mock-card mock-grid">
            <div class="mock-kpi"><strong>11,520</strong><span>Articles</span></div>
            <div class="mock-kpi"><strong>3,107</strong><span>Signals</span></div>
            <div class="mock-kpi"><strong style="color:#34d399">0.851</strong><span>Macro-F1</span></div>
          </div>
          <div style="font-size:0.7rem;color:#8c95a6;">S&amp;P Global &amp; CRISIL Hackathon · Semifinalist</div>
        </div>`
    },
    {
      id: 'ev-sprint',
      title: 'EV Sprint: Subscription for Gig Workers',
      category: 'Product Strategy',
      date: 'Case Study',
      tagline: 'Ride Electric. Work More. Flexible EV subscription removing upfront capital cost and charging anxiety for Indian gig workers.',
      tags: ['Product Strategy', 'User Research', 'EV Mobility'],
      problem: 'High upfront vehicle cost and charging anxiety block EV adoption among gig-economy delivery riders.',
      decisions: [
        'Researched gig-worker earning cycles, range requirements, and charging downtime.',
        'Designed a flexible, pay-as-you-earn EV subscription model replacing upfront ownership.',
        'Prioritized simple onboarding and predictable operating costs.'
      ],
      outcome: 'Clear, affordable subscription plan structured for Indian gig workers moving to electric.',
      highlights: [
        { label: 'Theme', value: 'Ride Electric. Work More.' },
        { label: 'Pain Point', value: 'Upfront Cost & Charging' },
        { label: 'Model', value: 'Flexible Subscription' }
      ],
      mockHtml: `
        <div class="proj-visual">
          <div class="mock-top"><span>PRODUCT CASE STUDY</span><span>MOBILITY</span></div>
          <div class="mock-card">
            <div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">EV | Sprint — Ride Electric. Work More.</div>
            <div class="mock-flow">
              <span class="mock-step">Cost Barrier</span><span>→</span>
              <span class="mock-step hi">Subscription Plan</span><span>→</span>
              <span class="mock-step">EV Adoption</span>
            </div>
          </div>
          <div style="font-size:0.72rem;color:var(--ink-3);">Gig-economy EV research &amp; pricing strategy</div>
        </div>`
    },
    {
      id: 'careersprint',
      title: 'CareerSprint: From Finding Jobs to Ready',
      category: 'Product Strategy',
      date: 'Case Study',
      tagline: 'Guided job-search companion for Indian students & fresh graduates (18–24) across Discover → Prepare → Apply → Track.',
      tags: ['Case Study', 'Roadmap', 'RICE', 'User Research'],
      problem: 'Students and fresh graduates (18–24) juggle disconnected job boards without a structured prep or tracking flow.',
      decisions: [
        'Benchmarked competitors, built 4 user personas, and framed friction as Discover, Prepare, and Execute.',
        'Designed the Discover → Prepare → Apply → Track companion journey.',
        'Prioritized features using RICE and drafted a 3-month roadmap with North-Star & guardrail metrics.'
      ],
      outcome: 'End-to-end PM case study turning passive browsing into interview-ready execution.',
      stepper: [
        { step: 'Discover', desc: 'Relevant role discovery matched to fresher skills and domains.' },
        { step: 'Prepare', desc: 'Targeted skill-gap checklists and interview preparation.' },
        { step: 'Apply', desc: 'Focused, high-signal application workflow.' },
        { step: 'Track', desc: 'Clear status pipeline for follow-ups and outcomes.' }
      ],
      highlights: [
        { label: 'Audience', value: 'Students 18–24' },
        { label: 'Personas', value: '4 Defined' },
        { label: 'Framework', value: 'RICE · 3-Mo' }
      ],
      mockHtml: `
        <div class="proj-visual">
          <div class="mock-top"><span>PM CASE STUDY</span><span>RICE · 3-MO ROADMAP</span></div>
          <div class="mock-card">
            <div style="font-weight:700;font-size:0.88rem;margin-bottom:6px;">Discover → Prepare → Apply → Track</div>
            <div class="mock-flow">
              <span class="mock-step hi">Discover</span>
              <span class="mock-step">Prepare</span>
              <span class="mock-step">Apply</span>
              <span class="mock-step">Track</span>
            </div>
          </div>
          <div style="font-size:0.72rem;color:var(--ink-3);">4 personas · North-star metric · Validation plan</div>
        </div>`
    },
    {
      id: 'meethub-ai',
      title: 'MeetHub AI — Meeting-to-Task Automation',
      category: 'AI & Engineering',
      date: 'AI Product',
      realImg: ['assets/meethub-live.jpg', 'assets/meethub-live.jpg'],
      tagline: 'Converts meeting audio into transcripts, summaries, decisions & synced Linear tasks via Whisper, Gemini API & Supabase.',
      tags: ['Next.js', 'Whisper', 'Gemini API', 'Linear API', 'Supabase'],
      problem: 'Action items, decisions, and owners routinely disappear inside unstructured meeting recordings.',
      decisions: [
        'Integrated Whisper for speech-to-text transcription and Gemini API for summaries, tasks, and deadlines.',
        'Connected the Linear API to automatically sync engineering deliverables.',
        'Built speaker activity and task tracking on Next.js + PostgreSQL/Supabase.'
      ],
      outcome: 'Cut manual meeting recap work and kept project deliverables visible in Linear.',
      highlights: [
        { label: 'STT Engine', value: 'Whisper' },
        { label: 'Extraction', value: 'Gemini API' },
        { label: 'Task Sync', value: 'Linear API' }
      ],
      mockHtml: `
        <div class="proj-visual">
          <div class="mock-top"><span>AI PRODUCT</span><span>AUTOMATION</span></div>
          <div class="mock-card">
            <div class="mock-flow">
              <span class="mock-step">Audio</span><span>→</span>
              <span class="mock-step">Whisper</span><span>→</span>
              <span class="mock-step hi">Gemini</span><span>→</span>
              <span class="mock-step">Linear</span>
            </div>
          </div>
          <div style="font-size:0.72rem;color:var(--ink-3);">Automated transcripts, action items &amp; deadlines</div>
        </div>`
    },
    {
      id: 'ola-dashboard',
      title: 'Ola Dashboard Using SQL & Power BI',
      category: 'Analytics',
      date: 'Jan 2026',
      realImg: ['https://media.licdn.com/dms/image/v2/D562DAQH5RBXB8ilHsA/profile-treasury-image-shrink_1280_1280/B56ZuyPDhMHIAQ-/0/1768221850587?e=1798902000&v=beta&t=p7vEh0zOsDdQoWOoXoRWVvS43sbhu5CZcH-LopWi0Jc', 'https://media.licdn.com/dms/image/v2/D562DAQG6E8hm2429XA/profile-treasury-image-shrink_1920_1920/B56Zuyu55aIgAc-/0/1768230199496?e=1798902000&v=beta&t=a-umA47-BuJGz08f9qmfZ9UejgTAyOdwO4QmYDr1Om8'],
      tagline: 'SQL & Power BI dashboard analyzing 20,189 ride bookings, revenue (₹1.11 Cr), cancellations, vehicle types, and ratings.',
      tags: ['SQL', 'Power BI', 'Excel', 'Data Analysis'],
      problem: 'Raw booking exports make it hard to isolate cancellation drivers, vehicle trends, and customer rating shifts.',
      decisions: [
        'Cleaned and aggregated 20,189 booking records in SQL before modeling KPIs in Power BI.',
        'Created dedicated tabs for Overall, Vehicle Type, Revenue, Cancellations, and Ratings.',
        'Surfaced status breakdowns (success, driver/customer cancelled, driver not found) and ride volume trends.'
      ],
      outcome: 'Executive-ready BI view covering ₹1,11,48,671 total booking value.',
      highlights: [
        { label: 'Bookings', value: '20,189' },
        { label: 'Value', value: '₹1,11,48,671' },
        { label: 'Stack', value: 'SQL · Power BI' }
      ],
      mockHtml: `
        <div class="proj-visual">
          <div class="mock-top"><span>BI ANALYTICS</span><span>JAN 2026</span></div>
          <div class="mock-card mock-grid">
            <div class="mock-kpi"><strong>20,189</strong><span>Bookings</span></div>
            <div class="mock-kpi"><strong>₹1.11 Cr</strong><span>Value</span></div>
            <div class="mock-kpi"><strong>5 Views</strong><span>Power BI</span></div>
          </div>
          <div style="font-size:0.72rem;color:var(--ink-3);">Overall · Vehicle · Revenue · Cancellations · Ratings</div>
        </div>`
    },
    {
      id: 'querypilot',
      title: 'QueryPilot — Natural Language to SQL',
      category: 'AI & Engineering',
      date: 'Aug 2026',
      tagline: 'Natural language to SQL assistant letting non-technical users query relational databases in plain English.',
      tags: ['SQL', 'LLMs', 'Data Tools'],
      problem: 'Writing ad-hoc SQL queries creates bottlenecks for product and business teams.',
      decisions: [
        'Translated plain-English prompts into executable SQL queries.',
        'Focused on clean result presentation for quick analytical exploration.'
      ],
      outcome: 'Faster self-serve data querying without manual SQL boilerplate.',
      highlights: [
        { label: 'Input', value: 'Plain English' },
        { label: 'Output', value: 'SQL Queries' },
        { label: 'Date', value: 'Aug 2026' }
      ],
      mockHtml: `
        <div class="proj-visual" style="background:var(--bg);align-items:center;justify-content:center;gap:16px;padding:24px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:44px;height:44px;border-radius:10px;background:var(--ink);display:grid;place-items:center;flex-shrink:0;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--bg)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <ellipse cx="12" cy="5.5" rx="7" ry="2.75"/>
                <path d="M5 5.5v6.5c0 1.52 3.13 2.75 7 2.75s7-1.23 7-2.75V5.5"/>
                <path d="M12 18.5l4.5-2-2 4.5-1-1.5-1.5-1z" fill="var(--bg)"/>
              </svg>
            </div>
            <div>
              <div style="font-size:1.38rem;font-weight:700;letter-spacing:-0.03em;line-height:1.1;color:var(--ink);">QueryPilot</div>
              <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-3);margin-top:3px;">Plain English → SQL</div>
            </div>
          </div>
          <div style="width:100%;max-width:340px;padding:10px 13px;border:1px solid var(--line);border-radius:8px;background:var(--bg-subtle);font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-2);display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">SELECT name, revenue FROM sales LIMIT 5;</span>
            <span style="color:var(--green);font-weight:600;flex-shrink:0;">SQL</span>
          </div>
        </div>`
    },
    {
      id: 'codelens',
      title: 'CODE REVIEWER',
      category: 'AI & Engineering',
      date: 'Mar – Apr 2026',
      realImg: ['assets/code-reviewer.png', 'assets/code-reviewer.png'],
      tagline: 'Automated AI code review web tool pairing Python Flask REST APIs with Gemini API for unfiltered bug checks & quality suggestions.',
      tags: ['Python', 'Flask', 'Gemini API', 'REST APIs'],
      problem: 'Manual first-pass code reviews slow teams down and let avoidable bugs slip into commits.',
      decisions: [
        'Integrated Flask backend REST APIs with Gemini API to generate structured review feedback.',
        'Added input validation and error handling for reliable response parsing.'
      ],
      outcome: 'Instant automated bug detection and code quality suggestions.',
      highlights: [
        { label: 'Backend', value: 'Python · Flask' },
        { label: 'AI Model', value: 'Gemini API' },
        { label: 'Focus', value: 'Code Reviews' }
      ],
      mockHtml: `
        <div class="proj-visual">
          <div class="mock-top"><span>DEVELOPER TOOL</span><span>FLASK + GEMINI</span></div>
          <div class="mock-card"><strong>CODE REVIEWER</strong><div style="color:var(--ink-3);margin-top:3px;">Unfiltered automated code review feedback</div></div>
          <div style="font-size:0.72rem;color:var(--ink-3);">Mar – Apr 2026</div>
        </div>`
    }
  ];

  /* ---------- EXPERIENCE ---------- */
  const EXPERIENCE = [
    {
      company: 'Enrichmentors',
      role: 'Product Management Intern',
      domain: 'Product',
      period: 'Oct – Dec 2026',
      logo: LI.enrichmentors,
      initials: 'EN',
      summary: 'Brand strategy, competitor analysis, positioning & promotional design for HR Generalist course.',
      bullets: [
        'Benchmarked Henry Harvin, HR & IR Academy, and Croma Campus to pinpoint the sub-₹600 starter-course white space.',
        'Built buyer personas, USP, #WholeLifecycleHR campaign funnel, and 90-day GTM rollout plan.',
        'Designed promotional creatives showcasing the LinkedIn learning community.'
      ],
      tags: ['Product Strategy', 'Competitor Analysis', 'Brand Positioning']
    },
    {
      company: 'ArsakTechnologies',
      role: 'Co-Founder / Founder’s Office',
      domain: 'Product',
      period: 'Aug – Oct 2026',
      initials: 'AR',
      summary: 'Early-stage technology venture focused on business automation & growth strategy.',
      bullets: [
        'Supported Founder’s Office across business strategy, growth research, and execution planning.',
        'Identified operational problems and explored practical automation-led product solutions.',
        'Handled cross-functional coordination from discovery to delivery.'
      ],
      tags: ['Founder’s Office', 'Strategy', 'Automation']
    },
    {
      company: 'PearlThoughts',
      role: 'AI Engineer Intern',
      domain: 'AI & Eng',
      period: 'Jan – Feb 2026',
      logo: LI.pearlthoughts,
      initials: 'PT',
      summary: 'Built an AST-based Python CLI tool for static analysis of ERPNext codebases.',
      bullets: [
        'Analyzed ERPNext source files via Python AST without executing code.',
        'Designed a 7-step workflow for codebase Q&A, structured JSON reports, and YAML tracking.',
        'Contributed across 30 Git commits covering features, debugging, and testing.'
      ],
      tags: ['Python', 'AST Analysis', 'REST APIs', 'Developer Tools'],
      repo: 'https://github.com/Abhi4621/ERPNext'
    },
    {
      company: 'Competence Exports Private Limited',
      role: 'Operations Intern',
      domain: 'Operations',
      period: 'Nov – Dec 2025',
      initials: 'CE',
      summary: 'Coordinated stakeholders, maintained RTM documentation, and supported UAT execution.',
      bullets: [
        'Coordinated with stakeholders to gather business requirements, clarify responsibilities, and share regular project updates.',
        'Maintained a detailed Requirements Traceability Matrix (RTM) to track requirements, ownership, status, and pending actions.',
        'Prepared comprehensive documentation, monitored deliverables, and followed up on tasks to support timely project execution.',
        'Assisted with UAT coordination, issue tracking, and milestone status reporting to keep project execution on schedule.'
      ],
      tags: ['Operations', 'RTM', 'UAT Coordination', 'Stakeholder Management']
    }
  ];

  /* ---------- SKILLS (clean groups, no fake % bars) ---------- */
  const SKILLS = [
    {
      title: 'Product & Strategy',
      items: ['Market Research', 'Competitor Analysis', 'Brand Positioning', 'User Personas', 'USP & Messaging', 'RICE Prioritization', 'Roadmapping', 'North-Star & Guardrails', 'Case Solving']
    },
    {
      title: 'Growth, Ops & Analytics',
      items: ['GTM Strategy', 'Funnel Design', 'Unit Economics', 'SQL', 'Power BI', 'Excel', 'Lead Generation', 'LinkedIn Outreach', 'Operations Execution']
    },
    {
      title: 'AI, ML & Engineering',
      items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'LLMs & RAG', 'Gemini API', 'NLP (FinBERT, XLM-R)', 'Whisper', 'Next.js & React', 'PostgreSQL', 'Supabase', 'Git & GitHub', 'AWS Basics']
    }
  ];

  /* ---------- CERTIFICATIONS & ACHIEVEMENTS ---------- */
  const CERTS = [
    { title: 'Product Wizards', issuer: 'IIM Ahmedabad', date: 'Oct 2026', category: 'Product & Case', logo: LI.iima, init: 'IIMA', desc: 'Product management credential from IIM Ahmedabad.', credId: '5a575c76-68ea-471a-9de8-8c17ef0c451f' },
    { title: 'Code to Connect Hackathon 2026', issuer: 'S&P Global & CRISIL', date: 'Semifinalist · 2,000+ regs', category: 'Hackathons', logo: LI.spglobal, init: 'S&P', desc: 'Reached semifinals building RiskPulse — AI/NLP financial risk intelligence platform.' },
    { title: 'Top 20% · The Great Rewiring', issuer: 'The Ken', date: '6,000+ teams · ~300 colleges', category: 'Product & Case', init: 'KEN', desc: 'Ranked in top 20% nationwide in The Ken’s business & strategy case competition.', photo: 'assets/the-ken-top20.png' },
    { title: 'Tata Imagination Challenge', issuer: 'Tata Group', date: 'Nov 2026', category: 'Product & Case', logo: LI.tata, init: 'TATA', desc: 'Participated in Tata Group’s national ideation challenge.' },
    { title: 'CS50 Intro to Artificial Intelligence', issuer: 'Harvard University', date: 'Nov 2026', category: 'Cloud & Tech', init: 'CS50', desc: 'Completed Harvard’s CS50 Introduction to AI with Python.' },
    { title: 'HackByte 3.0 · Wikimedia Track', issuer: 'IIITDM Jabalpur', date: 'Feb 2025', category: 'Hackathons', logo: LI.iiitdm, init: 'HB3', desc: 'Strong team performance collaborating on real-world Wikimedia challenges.', photo: 'assets/hackbyte-3.jpg' },
    { title: 'OCI Certified AI Foundations Associate', issuer: 'Oracle', date: 'Jul 2026', category: 'Cloud & Tech', logo: LI.oracle, init: 'OCI', desc: 'Cloud computing, ML, DL, and GenAI fundamentals on Oracle Cloud Infrastructure.' },
    { title: 'Google IT Support Certificate', issuer: 'Google', date: 'Professional Cert', category: 'Cloud & Tech', init: 'G', desc: 'Operating systems, networking, system administration & troubleshooting.' }
  ];

  /* ---------- REAL LINKEDIN PHOTOS FOR GALLERY (HIGH-RES) ---------- */
  const DEFAULT_GALLERY = [
    { kind: 'image', src: 'assets/hackbyte-3.jpg', fb: 'https://media.licdn.com/dms/image/v2/D4D2DAQG8LZj3qOhIJg/profile-treasury-image-shrink_1920_1920/B4DaFz1m98HsAk-/0/1792944795762?e=1798902000&v=beta&t=F26kfMKt8go3LfogKemOW4X6mEX08x-8bPiTtbCrI98', caption: 'HackByte 3.0 · IIITDM Jabalpur' },
    { kind: 'image', src: 'https://media.licdn.com/dms/image/v2/D4D2DAQGKgSSQ2JpSog/profile-treasury-image-shrink_8192_8192/profile-treasury-image-shrink_8192_8192/0/1739261468213?e=1798902000&v=beta&t=ria_RaS954Zusa5Z5OlfR4myWSlm74FnVaZ6qxUnbdE', fb: 'assets/linkedin/media_dwc_1.jpg', caption: 'Defence Warriors Club · VIT Bhopal' }
  ];

  /* ---------- ENRICHMENTORS 14-PAGE DATA ---------- */
  const ENRICH_DATA = {
    personas: [
      { id: 'riya', name: 'Riya, 23', segment: 'MBA HR · Tier-2 B-school, Pune', fit: 'BEST FIT', budget: '₹500–2.5K', goal: '₹4–6 LPA corporate HR job (not agency calling).', pain: 'Knows textbook models but gets stuck on “Sales attrition hit 15%, what now?” Worries about Reddit warnings on ₹18K bootcamps.', trigger: 'IIM-B mentor, 10 cases & 50 templates at ₹579 with 30-day refund.' },
      { id: 'karan', name: 'Karan, 26', segment: 'Recruiter · 2 yrs IT Staffing, Bengaluru', fit: 'MID-HIGH', budget: '₹500–5K', goal: 'Move from TA/sourcing to HR Generalist.', pain: 'Managers view him as just a sourcer with no PMS/OD/policy work. Unsure if ₹579 looks serious; knows he still needs PF/Excel later.', trigger: 'Learn the other 9 HR areas fast without cold sales calls.' },
      { id: 'ananya', name: 'Ananya, 21', segment: 'Final-yr BBA Student', fit: 'HIGH FIT', budget: '₹400–1.2K', goal: 'Decide between HR and marketing; first ₹2.5–4 LPA role.', pain: 'Low budget, watches mostly on phone, assumed HR meant events and hiring.', trigger: 'Low-cost trial + CV/HR templates before buying a big course.' }
    ],
    angles: [
      ['“Practical HR knowledge”', 'Partly', 'No', 'Too common; every rival claims this'],
      ['Full employee lifecycle', 'Yes (10/10)', 'Yes', 'Strong differentiator for MBAs & recruiters'],
      ['Business case studies', 'Yes (10 cases)', 'Yes', 'Best proof in free previews'],
      ['HR tied to business results', 'Yes (IIM-B / FMCG)', 'Strong', 'Best lead angle paired with lifecycle + 10 cases'],
      ['HRIS / AI tools', 'Weak (15m total)', 'No', 'Skip as headline; causes poor reviews'],
      ['Job readiness / placement', 'No placement', 'Crowded', 'Stick to “interview prep”, never “job guarantee”']
    ],
    competitors: [
      { name: 'Enrichmentors (Udemy)', priceNum: 579, priceLabel: '₹579 (list ₹3,369)', gap: '1×', duration: '7h 25m self-paced', cert: 'Udemy completion', instructor: 'Arun Singhal (IIM-B, 26+ yrs)', positioning: 'HRM/SHRM/HRBP foundation' },
      { name: 'HR & IR Academy', priceNum: 7999, priceLabel: '₹8K–10K / ₹12K–15K', gap: '13.8×', duration: '30 days live (BLR)', cert: 'ISO 9001:2015', instructor: 'H. Balakrishna (40+ yrs, ~4.8★)', positioning: 'Corporate HR, IR & Labour Laws' },
      { name: 'Henry Harvin (CHRG)', priceNum: 17595, priceLabel: '₹17,595 live / ₹12,317 self', gap: '30.4×', duration: '3 mos live / self', cert: 'CHRG (MSME/UKAF)', instructor: 'Rotating; mixed reviews', positioning: '10-in-1 CHRG bootcamp' },
      { name: 'Croma Campus', priceNum: 25000, priceLabel: '~₹25,000–27,778', gap: '43.2×', duration: '25–40 hrs live (NCR)', cert: 'Wipro DICE ID', instructor: 'Rotating; mixed Quora', positioning: 'Job-ready HR + tools + placement' }
    ],
    prosCons: [
      ['Discovery', 'PRO: Named IIM-B mentor. CON: Relies on Arun’s personal profile.', 'CON: Title says SHRM/SPHR vs URL HR Generalist.', 'PRO: Personal posts + club talks. CON: Needs steady cadence.'],
      ['Consideration', 'PRO: Honest “what it skips”. CON: Slide-reading doubts.', 'CON: Echo/noise needs clean audio demo.', 'PRO: 10-min case + WhatsApp list. CON: Free PDF collectors.'],
      ['Purchase', 'PRO: ₹579 + 30-day refund. CON: ₹3,369 list looks fake.', 'CON: Coupon overwrite drops payout 97% → 37%.', 'PRO: Fresh 30-day coupons. CON: Monthly link testing.'],
      ['During Course', 'PRO: 10 cases, 10 assignments, 50 templates. CON: MOOC drop-off.', 'CON: HRIS/AI 7m each; no Excel/PF/ESI.', 'PRO: 7-day checklist + next-steps PDF. CON: Keep links current.'],
      ['After', 'PRO: LinkedIn cert post & next courses. CON: Silent finishers.', 'CON: Unlisted internship review confusion.', 'PRO: Owned WhatsApp/email list. CON: Don’t push 5★ too early.']
    ],
    funnel: [
      { stage: 'Awareness', action: 'Scrolls IG, LinkedIn, or YouTube', msg: '45s Reel “HR ≠ cakes”, LinkedIn carousel, Shorts. Hook: “If you only know recruiting, HR Generalist interviews will catch you off guard.”' },
      { stage: 'Interest', action: 'Asks “Is this relevant in India?”', msg: 'Comment “CYCLE” to get 1-page lifecycle PDF by DM + join WhatsApp list.' },
      { stage: 'Consideration', action: 'Asks “Does he just read slides?”', msg: '10-min clean YouTube case video + honest ₹579 vs ₹12K vs ₹25K comparison + 5-day WhatsApp drip.' },
      { stage: 'Course Page', action: 'Asks “Why does title say SHRM?”', msg: 'Fresh own-coupon URL, browser tip, highlight 4.4★ & 50 templates.' },
      { stage: 'Enrolment', action: 'Asks “Can I refund if too basic?”', msg: 'WhatsApp Day 5: link, 1 positive review, 1 limitation, 30-day refund note (~₹462 net).' },
      { stage: 'Completion', action: 'Wants to finish fast for interviews', msg: '7-day checklist in Lecture 1 using 10 assignments & 50 templates.' },
      { stage: 'Referral', action: 'Shares proof; asks “What next?”', msg: 'LinkedIn cert prompt, review request, next course (AI for HR, Agile HR).' }
    ],
    risks: [
      { name: 'Overpromising', sev: 'CRITICAL', cls: 'tag-red', note: 'Reviews flag echo, slide-reading & SPHR confusion. State gaps openly & re-record noisy lectures.' },
      { name: 'Strong Competitors', sev: 'HIGH', cls: 'tag-amber', note: 'HR & IR (4.8★) & Henry Harvin own compliance search. Stay in the sub-₹600 starter lane.' },
      { name: 'Blending In', sev: 'HIGH', cls: 'tag-amber', note: 'Generic ₹449–₹649 Udemy rivals. Lead with Arun’s IIM-B / Unilever / J&J credibility + 50 files.' },
      { name: 'Saves, No Buys', sev: 'HIGH', cls: 'tag-amber', note: 'PDF collectors never buy. Bridge with 10-min case video & WhatsApp poll before coupon.' },
      { name: 'Drop-off / Rating', sev: 'HIGH', cls: 'tag-amber', note: 'MOOC drop-off pulls rating <4.4★. Add 7-day checklist & prompt finishers.' },
      { name: 'Udemy Dependence', sev: 'HIGH', cls: 'tag-amber', note: 'Coupon already overwritten once. Build owned WhatsApp/email list first.' },
      { name: 'Low Organic Reach', sev: 'MED-HIGH', cls: 'tag', note: 'Company pages underperform. Post from Arun’s profile + free MBA talks.' },
      { name: 'Price Anchoring', sev: 'MEDIUM', cls: 'tag-accent', note: '₹3,369 list feels inflated. Anchor ₹579 vs ₹12K–₹25K bootcamps, not “83% off”.' }
    ],
    tests: [
      ['1. 10-pillar LinkedIn carousel', 'MBA HR, TA', '2 PDF carousels on Arun’s LinkedIn + “CYCLE” DM + coupon #1', 'Save ≥3%, ≥40 DMs, CTR ≥12%', 'Keep weekly if ≥3 sales/post'],
      ['2. HR scenario quiz', 'MBA Sem 2–4', '10-Q Google Form / Unstop quiz + score PDF + coupon #2', '≥150 finishes, ≥4% CVR', 'Share with 10 clubs if ≥4%'],
      ['3. Free 10-min case video', 'Warm leads', 'Cleanest case on YouTube + coupon #3', 'AVD ≥45%, CTR ≥5%, refunds <5%', 'Pin across profiles if ≥5%'],
      ['4. Skills checklist drip', 'IG Reels', '1-page Canva PDF via 3 Reels + 5-day WA list + coupon #4', 'Opt-in ≥25%, CVR ≥5%', 'Boost winner later if ≥5%'],
      ['5. 3 MBA club talks', 'Tier-2/3 MBA', 'DM 15 HR clubs, host 3 free 60-min talks + coupon #5', '≥120 live, ≥8% CVR', 'Book 25 colleges if ≥8%']
    ],
    budget: [
      { head: 'Test boosts / retargeting', share: 40, amt: 10000, color: '#1d4ed8', note: 'Only after Day 45, behind winning Reel/video' },
      { head: 'Audio cleanup & editing', share: 24, amt: 6000, color: '#047857', note: 'Mic polish, re-record 3 noisy lectures, Reel cuts' },
      { head: 'Tools & automation', share: 20, amt: 5000, color: '#b45309', note: 'Canva Pro, DM automation, quiz/form setup' },
      { head: 'Campus / Telegram collab', share: 16, amt: 4000, color: '#b91c1c', note: '1–2 vetted HR job-channel PDF drops' }
    ],
    validationQs: [
      'Is the 8-week virtual internship / viva cert / Google Meet perk active for every Udemy buyer?',
      'What are real baselines: Udemy CVR, India % share, refund rate, coupon vs organic split & completion %?',
      'Who actually buys (MBAs vs freshers vs recruiters), and why do visitors leave? (Run n=50 poll)',
      'Why did coupon 643C826EA2270F4602DC redirect to 25BBPMXNVD35, and how do we stop it recurring?',
      'Do ₹579 buyers become repeat buyers of Arun’s other courses?',
      'Do learners from free content refund and rate differently than discount-only buyers?'
    ]
  };

  /* ---------- UTILS ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
  }
  function copyText(text, label = 'Item') {
    navigator.clipboard?.writeText(text).then(() => showToast(`${label} copied`)).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`${label} copied`);
    });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]');
    if (b) copyText(b.dataset.copy, b.dataset.copyLabel || 'Text');
    const prev = e.target.closest('[data-preview-src]');
    if (prev && lightboxModal) {
      document.getElementById('lightboxTitle').textContent = prev.dataset.previewTitle || 'Preview';
      document.getElementById('lightboxBody').innerHTML = `<img src="${prev.dataset.previewSrc}" alt="${prev.dataset.previewTitle || ''}" style="max-height:84vh;max-width:100%;width:auto;height:auto;border-radius:8px;" />`;
      openModalEl(lightboxModal);
    }
  });

  /* ---------- THEME ---------- */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.getElementById('themeIconSun');
  const moonIcon = document.getElementById('themeIconMoon');
  function applyTheme(t) {
    html.setAttribute('data-theme', t);
    localStorage.setItem('ap_theme_v2', t);
    sunIcon.style.display = t === 'dark' ? 'none' : 'block';
    moonIcon.style.display = t === 'dark' ? 'block' : 'none';
  }
  applyTheme(localStorage.getItem('ap_theme_v2') || 'light');
  themeToggle.addEventListener('click', () => applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  /* ---------- MOBILE MENU & SCROLL ---------- */
  const mobileDrawer = document.getElementById('mobileDrawer');
  document.getElementById('mobileMenuBtn').addEventListener('click', () => mobileDrawer.classList.toggle('open'));
  mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileDrawer.classList.remove('open')));

  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0}%`;
    let active = sections[0]?.id;
    for (const s of sections) if (s.offsetTop <= window.scrollY + 140) active = s.id;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));
  }, { passive: true });

  /* ---------- AVATAR UPLOAD ---------- */
  const avatarImg = document.getElementById('avatarImage');
  const avatarFallback = document.getElementById('avatarFallback');
  const avatarInput = document.getElementById('avatarFileInput');
  const savedAvatar = localStorage.getItem('ap_avatar_v2');
  if (savedAvatar) {
    avatarImg.src = savedAvatar;
    avatarImg.style.display = 'block';
    avatarFallback.style.display = 'none';
  }
  document.getElementById('avatarUploadTrigger').addEventListener('click', () => avatarInput.click());
  avatarInput.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try { localStorage.setItem('ap_avatar_v2', r.result); } catch (_) {}
      avatarImg.src = r.result;
      avatarImg.style.display = 'block';
      avatarFallback.style.display = 'none';
      showToast('Profile photo updated');
    };
    r.readAsDataURL(f);
  });

  /* ---------- QUICK PAYOUT SIMULATOR ---------- */
  const qSlider = document.getElementById('quickSalesSlider');
  if (qSlider) {
    const updateQuick = () => {
      const s = Number(qSlider.value);
      document.getElementById('quickSalesLabel').textContent = `${s.toLocaleString('en-IN')} sales`;
      document.getElementById('quickOrganicOut').textContent = fmtINR(s * 176.10);
      document.getElementById('quickOwnOut').textContent = fmtINR(s * 461.68);
      document.getElementById('quickGapOut').textContent = '+' + fmtINR(s * 285.58);
    };
    qSlider.addEventListener('input', updateQuick);
    updateQuick();
  }

  /* ---------- RENDER PROJECTS ---------- */
  const projectsGrid = document.getElementById('projectsGrid');
  let pFilter = 'all', pSearch = '';
  function renderProjects() {
    const q = pSearch.trim().toLowerCase();
    const list = PROJECTS.filter(p => (pFilter === 'all' || p.category === pFilter) && (!q || [p.title, p.tagline, p.category, ...p.tags].join(' ').toLowerCase().includes(q)));
    if (!list.length) {
      projectsGrid.innerHTML = `<div style="grid-column:1/-1;padding:34px;text-align:center;color:var(--ink-3);border:1px dashed var(--line-strong);border-radius:var(--radius);">No projects match “${q}”.</div>`;
      return;
    }
    projectsGrid.innerHTML = list.map(p => {
      const visual = p.realImg
        ? `<div class="proj-visual has-real-img"><img class="real-cover" src="${p.realImg[0]}" data-fallback="${p.realImg[1]}" alt="${p.title}" loading="lazy" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}else{this.parentElement.outerHTML=decodeURIComponent('${encodeURIComponent(p.mockHtml)}');}" /></div>`
        : p.mockHtml;
      return `
        <article class="project-card" data-pid="${p.id}">
          ${visual}
          <div class="project-body">
            <div class="project-meta-top"><span>${p.category}</span><span>${p.date}</span></div>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-tagline">${p.tagline}</p>
            <div class="tags">${p.tags.slice(0, 4).map(t => `<span class="tag">${t}</span>`).join('')}</div>
            <div class="project-foot">
              <span>${p.isEnrichmentors ? 'Open 5-tab strategy deck' : 'View details'}</span>
              <span>→</span>
            </div>
          </div>
        </article>`;
    }).join('');
    projectsGrid.querySelectorAll('.project-card').forEach(c => c.addEventListener('click', () => openProjectModal(c.dataset.pid)));
  }
  renderProjects();

  document.getElementById('projectFilters').addEventListener('click', (e) => {
    const b = e.target.closest('.filter-tab');
    if (!b) return;
    document.querySelectorAll('#projectFilters .filter-tab').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    pFilter = b.dataset.filter;
    renderProjects();
  });
  document.getElementById('projectSearch').addEventListener('input', (e) => { pSearch = e.target.value; renderProjects(); });
  document.getElementById('gridViewBtn').addEventListener('click', () => {
    projectsGrid.classList.remove('list-view');
    document.getElementById('gridViewBtn').classList.add('active');
    document.getElementById('listViewBtn').classList.remove('active');
  });
  document.getElementById('listViewBtn').addEventListener('click', () => {
    projectsGrid.classList.add('list-view');
    document.getElementById('listViewBtn').classList.add('active');
    document.getElementById('gridViewBtn').classList.remove('active');
  });

  /* ---------- RENDER EXPERIENCE ---------- */
  const expTimeline = document.getElementById('expTimeline');
  let eFilter = 'all';
  function renderExp() {
    const list = EXPERIENCE.filter(x => eFilter === 'all' || x.domain === eFilter);
    expTimeline.innerHTML = list.map((x, i) => `
      <div class="exp-row ${i < 2 ? 'expanded' : ''}">
        <div class="exp-period">${x.period}</div>
        <div>
          <div class="exp-company-line" data-exp-toggle>
            <div class="exp-logo-box">${x.logo ? imgTag(x.logo, `${x.company} logo`, x.initials) : x.initials}</div>
            <div>
              <div class="exp-company">${x.company}</div>
              <div class="exp-role">${x.role}</div>
            </div>
          </div>
          <p class="exp-summary">${x.summary}</p>
          <div class="exp-details">
            <ul class="clean-bullets">${x.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <div class="tags">${x.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
              ${x.linkedCaseId ? `<button class="text-link" data-open-case="${x.linkedCaseId}">Open Strategy Deck →</button>` : ''}
              ${x.repo ? `<a class="text-link" href="${x.repo}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>` : ''}
            </div>
          </div>
        </div>
        <button class="exp-toggle-btn" data-exp-toggle>${i < 2 ? 'Less' : 'Details'}</button>
      </div>
    `).join('');

    expTimeline.querySelectorAll('[data-exp-toggle]').forEach(el => {
      el.addEventListener('click', () => {
        const row = el.closest('.exp-row');
        const open = row.classList.toggle('expanded');
        row.querySelector('.exp-toggle-btn').textContent = open ? 'Less' : 'Details';
      });
    });
    expTimeline.querySelectorAll('[data-open-case]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); openProjectModal(btn.dataset.openCase); });
    });
  }
  renderExp();

  document.getElementById('expFilters').addEventListener('click', (e) => {
    const b = e.target.closest('.filter-tab');
    if (!b) return;
    document.querySelectorAll('#expFilters .filter-tab').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    eFilter = b.dataset.filter;
    renderExp();
  });

  /* ---------- RENDER SKILLS ---------- */
  document.getElementById('skillsGrid').innerHTML = SKILLS.map(col => `
    <div class="skill-col">
      <h3>${col.title}</h3>
      <div class="skill-list">${col.items.map(s => `<span class="tag">${s}</span>`).join('')}</div>
    </div>
  `).join('');

  /* ---------- RENDER CERTS ---------- */
  const certsGrid = document.getElementById('certsGrid');
  let cFilter = 'all';
  function renderCerts() {
    const list = CERTS.filter(c => cFilter === 'all' || c.category === cFilter);
    certsGrid.innerHTML = list.map(c => `
      <div class="cert-item">
        <div class="cert-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="exp-logo-box" style="width:34px;height:34px;">${c.logo ? imgTag(c.logo, `${c.issuer} logo`, c.init) : c.init}</div>
            <div>
              <h3>${c.title}</h3>
              <div class="cert-issuer">${c.issuer} · ${c.date}</div>
            </div>
          </div>
          <span class="tag">${c.category}</span>
        </div>
        <p>${c.desc}</p>
        ${c.photo ? `<div class="cert-photo-wrap" data-preview-src="${c.photo}" data-preview-title="${c.title}" style="margin-top:6px;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--bg-subtle);padding:6px;cursor:pointer;"><img src="${c.photo}" alt="${c.title}" loading="lazy" style="width:100%;height:auto;max-height:260px;object-fit:contain;border-radius:4px;" /></div>` : ''}
        ${c.credId ? `<button class="cred-btn" data-copy="${c.credId}" data-copy-label="Credential ID">Copy ID: ${c.credId.slice(0, 14)}…</button>` : ''}
      </div>
    `).join('');
  }
  renderCerts();

  document.getElementById('certFilters').addEventListener('click', (e) => {
    const b = e.target.closest('.filter-tab');
    if (!b) return;
    document.querySelectorAll('#certFilters .filter-tab').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    cFilter = b.dataset.filter;
    renderCerts();
  });

  /* ---------- MODALS ---------- */
  const projectModal = document.getElementById('projectModal');
  const modalBadges = document.getElementById('modalBadges');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalTabs = document.getElementById('modalTabs');
  const modalBody = document.getElementById('modalBody');

  const closeModal = (el) => { el.classList.remove('open'); document.body.style.overflow = ''; };
  const openModalEl = (el) => { el.classList.add('open'); document.body.style.overflow = 'hidden'; };

  document.getElementById('closeProjectModal').addEventListener('click', () => closeModal(projectModal));
  projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeModal(projectModal); });
  document.getElementById('openFeaturedBtnHero')?.addEventListener('click', () => openProjectModal('enrichmentors-strategy', 'overview'));
  document.getElementById('openEnrichmentorsModal')?.addEventListener('click', () => openProjectModal('enrichmentors-strategy', 'overview'));
  document.getElementById('openEconTabBtn')?.addEventListener('click', () => openProjectModal('enrichmentors-strategy', 'economics'));

  function openProjectModal(id, tab = 'overview') {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    if (p.isEnrichmentors) return openEnrichmentors(tab);

    modalTabs.style.display = 'none';
    modalBadges.innerHTML = `<span class="tag tag-accent">${p.category}</span><span class="tag">${p.date}</span>`;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.tagline;

    modalBody.innerHTML = `
      ${p.realImg ? `<div style="border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);margin-bottom:18px;background:var(--bg-subtle);padding:8px;display:grid;place-items:center;"><img src="${p.realImg[0]}" data-fallback="${p.realImg[1]}" alt="${p.title}" style="width:100%;height:auto;max-height:480px;object-fit:contain;border-radius:4px;" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}else{this.parentElement.style.display='none';}" /></div>` : ''}
      <div class="info-grid-3">${(p.highlights || []).map(h => `<div class="stat-box"><div class="val" style="font-size:1.08rem;">${h.value}</div><div class="lbl">${h.label}</div></div>`).join('')}</div>
      <h4 class="sub-heading">Problem</h4>
      <p style="margin:0 0 12px;font-size:0.9rem;color:var(--ink-2);">${p.problem}</p>
      ${p.stepper ? `<h4 class="sub-heading">Flow</h4><div class="info-grid-2" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));">${p.stepper.map((s, i) => `<div class="stat-box"><div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent);margin-bottom:4px;">0${i + 1} · ${s.step}</div><div style="font-size:0.8rem;color:var(--ink-2);">${s.desc}</div></div>`).join('')}</div>` : ''}
      <h4 class="sub-heading">Key Decisions &amp; Implementation</h4>
      <ul class="clean-bullets">${p.decisions.map(d => `<li>${d}</li>`).join('')}</ul>
      <h4 class="sub-heading">Outcome</h4>
      <div class="stat-box" style="background:var(--green-soft);border-color:transparent;"><p style="margin:0;font-size:0.88rem;">${p.outcome}</p></div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--line);">
        <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div style="display:flex;gap:8px;">
          ${p.github ? `<a class="btn btn-secondary btn-sm" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ''}
          ${p.liveUrl ? `<a class="btn btn-primary btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
        </div>
      </div>`;
    openModalEl(projectModal);
  }

  function openEnrichmentors(activeTab = 'overview') {
    modalBadges.innerHTML = `<span class="tag tag-accent">Flagship Case Study</span><span class="tag">14-Page PDF</span><span class="tag">Checked Dec 19, 2026</span>`;
    modalTitle.textContent = 'Enrichmentors HR Generalist Course: Brand Strategy & Growth Plan';
    modalSubtitle.textContent = 'Oct 1, 2026 · Abhi Pandey · Udemy Starter Course (₹579, list ₹3,369) · Arun Singhal (IIM-B, 26+ yrs FMCG)';
    const tabs = [
      ['overview', '1. Overview & Personas'],
      ['economics', '2. Unit Economics Calc'],
      ['competitors', '3. Competitors & Journey'],
      ['funnel', '4. Funnel, Risks & 5 Tests'],
      ['rollout', '5. Budget & 90-Day Plan']
    ];
    modalTabs.style.display = 'flex';
    modalTabs.innerHTML = tabs.map(([id, label]) => `<button class="modal-tab ${id === activeTab ? 'active' : ''}" data-etab="${id}">${label}</button>`).join('');
    modalTabs.querySelectorAll('.modal-tab').forEach(btn => btn.addEventListener('click', () => {
      modalTabs.querySelectorAll('.modal-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderEnrichTab(btn.dataset.etab);
    }));
    renderEnrichTab(activeTab);
    openModalEl(projectModal);
  }

  function renderEnrichTab(tab) {
    if (tab === 'overview') {
      modalBody.innerHTML = `
        <div class="info-grid-3">
          <div class="stat-box"><div class="val">34,578</div><div class="lbl">Enrolled · 4.4★ (1,745 ratings)</div></div>
          <div class="stat-box"><div class="val">13 / 51</div><div class="lbl">Sections / Lectures · 7h 25m</div></div>
          <div class="stat-box"><div class="val">10 · 10 · 50</div><div class="lbl">Cases · Assignments · Templates</div></div>
        </div>
        <h4 class="sub-heading">Proposed Positioning</h4>
        <div class="stat-box" style="margin-bottom:14px;">
          <div style="font-weight:600;color:var(--accent);margin-bottom:5px;">“Stop Studying HR in Chapters. Run the Whole Employee Lifecycle.”</div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-2);"><strong>Proposed Title:</strong> HR Generalist Foundation: Complete Employee Lifecycle &amp; HRM. <strong>Claims to avoid:</strong> “100% placement”, “SHRM/SPHR accredited”, “PF/ESI/Excel/Zoho training”, and unverified 8-week internship claims.</p>
        </div>
        <h4 class="sub-heading">Target Learner Personas (validate with 8–10 real interviews)</h4>
        <div class="persona-tabs" id="personaTabs">
          ${ENRICH_DATA.personas.map((p, i) => `<button class="filter-tab ${i === 0 ? 'active' : ''}" data-pid="${p.id}">${p.name} · ${p.fit}</button>`).join('')}
        </div>
        <div class="stat-box" id="personaCard" style="margin-bottom:16px;"></div>
        <h4 class="sub-heading">Positioning Angles Tested</h4>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Angle</th><th>In Course?</th><th>Unique?</th><th>Note</th></tr></thead><tbody>${ENRICH_DATA.angles.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>`;
      const show = (id) => {
        const p = ENRICH_DATA.personas.find(x => x.id === id) || ENRICH_DATA.personas[0];
        document.getElementById('personaCard').innerHTML = `
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;"><strong>${p.name} — <span style="font-weight:400;color:var(--ink-3);">${p.segment}</span></strong><span class="tag tag-green">${p.fit} · ${p.budget}</span></div>
          <p style="margin:0 0 4px;font-size:0.83rem;"><strong>Goal:</strong> ${p.goal}</p>
          <p style="margin:0 0 4px;font-size:0.83rem;color:var(--ink-2);"><strong>Pain:</strong> ${p.pain}</p>
          <p style="margin:0;font-size:0.83rem;color:var(--green);"><strong>Trigger:</strong> ${p.trigger}</p>`;
      };
      show('riya');
      document.getElementById('personaTabs').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        document.querySelectorAll('#personaTabs button').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); show(b.dataset.pid);
      });
    }

    if (tab === 'economics') {
      modalBody.innerHTML = `
        <div class="stat-box" style="background:var(--amber-soft);border-color:transparent;margin-bottom:14px;font-size:0.83rem;">
          <strong>Coupon Overwrite Finding:</strong> On Dec 19, 2026, coupon <code>643C826EA2270F4602DC</code> redirected to Udemy promo <code>25BBPMXNVD35</code>, cutting payout ~2.6× (₹461.68 → ₹176.10). App-store sales also lose ~30%.
        </div>
        <div class="calc-panel">
          <div class="calc-sliders">
            <div class="slider-control"><label><span>Monthly Web Sales</span><span id="ecSalesVal" style="font-family:var(--font-mono);color:var(--accent);">1,000</span></label><input type="range" id="ecSalesSlider" min="50" max="5000" step="50" value="1000" /></div>
            <div class="slider-control"><label><span>Own Coupon Share</span><span id="ecShareVal" style="font-family:var(--font-mono);color:var(--green);">50%</span></label><input type="range" id="ecShareSlider" min="0" max="100" step="5" value="50" /></div>
          </div>
          <div class="info-grid-3" style="margin-bottom:12px;">
            <div class="stat-box"><div class="val" id="ecTotalOut">₹3,18,890</div><div class="lbl">Blended payout (pre-TDS)</div></div>
            <div class="stat-box"><div class="val" id="ecGapOut" style="color:var(--green);">+₹2,85,580</div><div class="lbl">100% own vs promo gap</div></div>
            <div class="stat-box"><div class="val" id="ecBeOut">12.8×</div><div class="lbl">vs ₹25K budget (~55 BE sales)</div></div>
          </div>
          <div class="bar-compare">
            <div><div class="bar-row-label"><span>All Own Coupon (₹461.68 / 97%)</span><span id="ecBarOwnLbl">₹4,61,680</span></div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--green);"></div></div></div>
            <div><div class="bar-row-label"><span>Blended Mix</span><span id="ecBarMixLbl">₹3,18,890</span></div><div class="bar-track"><div class="bar-fill" id="ecBarMix" style="width:69%;background:var(--accent);"></div></div></div>
            <div><div class="bar-row-label"><span>All Udemy Promo (₹176.10 / 37%)</span><span id="ecBarOrgLbl">₹1,76,100</span></div><div class="bar-track"><div class="bar-fill" style="width:38%;background:var(--amber);"></div></div></div>
          </div>
        </div>
        <h4 class="sub-heading">Per-Sale Breakdown (₹579 Web Sale)</h4>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Particulars</th><th>Udemy Promo</th><th>Own Coupon</th><th>Diff</th></tr></thead><tbody>
          <tr><td>Price paid (incl. GST)</td><td>₹579.00</td><td>₹579.00</td><td>₹0</td></tr>
          <tr><td>(-) Est. GST (18% incl.)</td><td>₹88.32</td><td>₹88.32</td><td>₹0</td></tr>
          <tr><td>(-) Processing fee (3%)</td><td>₹14.72</td><td>₹14.72</td><td>₹0</td></tr>
          <tr><td><strong>Net pool</strong></td><td><strong>₹475.96</strong></td><td><strong>₹475.96</strong></td><td>₹0</td></tr>
          <tr><td>(-) Udemy cut</td><td>₹299.86 (63%)</td><td>₹14.28 (3%)</td><td>-₹285.58</td></tr>
          <tr><td><strong>Est. payout (pre-TDS)</strong></td><td><strong>₹176.10 (37%)</strong></td><td><strong>₹461.68 (97%)</strong></td><td style="color:var(--green);font-weight:700;">+₹285.58</td></tr>
        </tbody></table></div>`;
      const sS = document.getElementById('ecSalesSlider'), shS = document.getElementById('ecShareSlider');
      const run = () => {
        const s = Number(sS.value), sh = Number(shS.value) / 100;
        const own = s * 461.68, org = s * 176.10, mix = s * (sh * 461.68 + (1 - sh) * 176.10);
        document.getElementById('ecSalesVal').textContent = s.toLocaleString('en-IN');
        document.getElementById('ecShareVal').textContent = `${Math.round(sh * 100)}%`;
        document.getElementById('ecTotalOut').textContent = fmtINR(mix);
        document.getElementById('ecGapOut').textContent = '+' + fmtINR(own - org);
        document.getElementById('ecBeOut').textContent = `${(mix / 25000).toFixed(1)}×`;
        document.getElementById('ecBarOwnLbl').textContent = fmtINR(own);
        document.getElementById('ecBarMixLbl').textContent = fmtINR(mix);
        document.getElementById('ecBarOrgLbl').textContent = fmtINR(org);
        document.getElementById('ecBarMix').style.width = `${(mix / own) * 100}%`;
      };
      sS.addEventListener('input', run); shS.addEventListener('input', run); run();
    }

    if (tab === 'competitors') {
      let asc = true;
      const draw = () => {
        const rows = [...ENRICH_DATA.competitors].sort((a, b) => asc ? a.priceNum - b.priceNum : b.priceNum - a.priceNum);
        modalBody.innerHTML = `
          <div class="calc-panel"><div class="bar-compare">${ENRICH_DATA.competitors.map(c => `<div><div class="bar-row-label"><span>${c.name}</span><span>${c.priceLabel} (${c.gap})</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.max(3, (c.priceNum / 25000) * 100)}%;background:${c.priceNum === 579 ? 'var(--green)' : 'var(--accent)'};"></div></div></div>`).join('')}</div></div>
          <h4 class="sub-heading">Competitor Matrix (click Pricing to sort)</h4>
          <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Provider</th><th class="sortable" id="sortTh">Pricing ${asc ? '↑' : '↓'}</th><th>Duration</th><th>Cert</th><th>Instructor</th><th>Positioning</th></tr></thead><tbody>${rows.map(c => `<tr><td><strong>${c.name}</strong></td><td>${c.priceLabel}</td><td>${c.duration}</td><td>${c.cert}</td><td>${c.instructor}</td><td>${c.positioning}</td></tr>`).join('')}</tbody></table></div>
          <h4 class="sub-heading">Learner Journey — Pros &amp; Cons</h4>
          <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Stage</th><th>Learner Experience</th><th>Content / Product</th><th>Marketing &amp; Ops</th></tr></thead><tbody>${ENRICH_DATA.prosCons.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>`;
        document.getElementById('sortTh').addEventListener('click', () => { asc = !asc; draw(); });
      };
      draw();
    }

    if (tab === 'funnel') {
      modalBody.innerHTML = `
        <h4 class="sub-heading">#WholeLifecycleHR — 7-Stage Funnel</h4>
        <div class="stepper-row" id="fSteps">${ENRICH_DATA.funnel.map((f, i) => `<button class="step-btn ${i === 0 ? 'active' : ''}" data-fi="${i}">${i + 1}. ${f.stage}</button>`).join('')}</div>
        <div class="stat-box" id="fDetail" style="margin-bottom:16px;"></div>
        <h4 class="sub-heading">5 Cheap Organic Tests (30 Days, Under ₹5,000)</h4>
        <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Test</th><th>Who</th><th>How to Run</th><th>Target</th><th>Next Call</th></tr></thead><tbody>${ENRICH_DATA.tests.map(t => `<tr><td><strong>${t[0]}</strong></td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td><td>${t[4]}</td></tr>`).join('')}</tbody></table></div>
        <h4 class="sub-heading">Risks &amp; Mitigations</h4>
        <div class="info-grid-2">${ENRICH_DATA.risks.map(r => `<div class="stat-box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;"><strong>${r.name}</strong><span class="tag ${r.cls}">${r.sev}</span></div><div style="font-size:0.79rem;color:var(--ink-2);">${r.note}</div></div>`).join('')}</div>`;
      const show = (i) => {
        const f = ENRICH_DATA.funnel[i];
        document.getElementById('fDetail').innerHTML = `<strong>Stage ${i + 1}: ${f.stage}</strong><div style="font-size:0.83rem;margin-top:4px;"><b>Action:</b> ${f.action}</div><div style="font-size:0.83rem;color:var(--ink-2);margin-top:3px;"><b>Messaging:</b> ${f.msg}</div>`;
      };
      show(0);
      document.getElementById('fSteps').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        document.querySelectorAll('#fSteps button').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); show(Number(b.dataset.fi));
      });
    }

    if (tab === 'rollout') {
      const r = 68, circ = 2 * Math.PI * r; let off = 0;
      const slices = ENRICH_DATA.budget.map(b => {
        const len = (b.share / 100) * circ;
        const s = `<circle cx="95" cy="95" r="${r}" fill="transparent" stroke="${b.color}" stroke-width="22" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-off}" transform="rotate(-90 95 95)"/>`;
        off += len; return s;
      }).join('');
      const checks = JSON.parse(localStorage.getItem('ap_enrich_checks_v2') || '{}');
      modalBody.innerHTML = `
        <h4 class="sub-heading">90-Day Budget (₹25,000 · ~55 own-coupon sales break-even)</h4>
        <div class="budget-layout">
          <svg viewBox="0 0 190 190" width="180" height="180" style="margin:0 auto;">${slices}<text x="95" y="92" text-anchor="middle" fill="var(--ink)" font-size="18" font-weight="700">₹25K</text><text x="95" y="109" text-anchor="middle" fill="var(--ink-3)" font-size="10">90-Day Plan</text></svg>
          <div>${ENRICH_DATA.budget.map(b => `<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--line);font-size:0.83rem;"><div style="display:flex;gap:8px;"><span style="width:10px;height:10px;border-radius:2px;background:${b.color};margin-top:5px;flex-shrink:0;"></span><div><strong>${b.head}</strong><div style="font-size:0.75rem;color:var(--ink-3);">${b.note}</div></div></div><div style="text-align:right;white-space:nowrap;"><strong>${fmtINR(b.amt)}</strong><div style="font-size:0.72rem;color:var(--ink-3);">${b.share}%</div></div></div>`).join('')}</div>
        </div>
        <div class="info-grid-3">
          <div class="stat-box"><div style="font-weight:700;font-size:0.82rem;margin-bottom:4px;">Days 1–30 · Fix &amp; Test</div><div style="font-size:0.79rem;color:var(--ink-2);">Update title/audio, verify internship note, create 30-day coupons, run 5 tests (&lt;₹5K).</div></div>
          <div class="stat-box"><div style="font-weight:700;font-size:0.82rem;margin-bottom:4px;">Days 31–60 · Scale Winners</div><div style="font-size:0.79rem;color:var(--ink-2);">Double down on top 2 channels, book 10+ MBA clubs, put ₹10K behind winning video.</div></div>
          <div class="stat-box"><div style="font-weight:700;font-size:0.82rem;margin-bottom:4px;">Days 61–90 · Own Audience</div><div style="font-size:0.79rem;color:var(--ink-2);">Grow WA/email list independently, prompt cert posts, upsell AI for HR &amp; Agile HR.</div></div>
        </div>
        <h4 class="sub-heading">Key Questions for Validation</h4>
        <div id="valChecks">${ENRICH_DATA.validationQs.map((q, i) => `<label class="checklist-item ${checks[i] ? 'checked' : ''}"><input type="checkbox" data-ci="${i}" ${checks[i] ? 'checked' : ''} /><span>${q}</span></label>`).join('')}</div>`;
      document.getElementById('valChecks').addEventListener('change', (e) => {
        const cb = e.target.closest('input'); if (!cb) return;
        const n = JSON.parse(localStorage.getItem('ap_enrich_checks_v2') || '{}');
        n[cb.dataset.ci] = cb.checked; localStorage.setItem('ap_enrich_checks_v2', JSON.stringify(n));
        cb.closest('.checklist-item').classList.toggle('checked', cb.checked);
      });
    }
  }

  /* ---------- COMMAND PALETTE ---------- */
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  const cmdItems = [
    ...PROJECTS.map(p => ({ label: p.title, type: 'Project', action: () => openProjectModal(p.id) })),
    ...EXPERIENCE.map(x => ({ label: `${x.company} — ${x.role}`, type: 'Role', action: () => { location.hash = '#experience'; } })),
    ...CERTS.map(c => ({ label: c.title, type: 'Credential', action: () => { location.hash = '#certs'; } })),
    { label: 'Toggle Light / Dark Mode', type: 'Theme', action: () => themeToggle.click() }
  ];
  const renderCmd = (q = '') => {
    const hits = cmdItems.filter(it => !q || (it.label + it.type).toLowerCase().includes(q.toLowerCase()));
    cmdResults.innerHTML = hits.map((it, i) => `<div class="cmd-item" data-i="${i}"><span>${it.label}</span><span>${it.type}</span></div>`).join('') || `<div style="padding:14px;text-align:center;color:var(--ink-3);font-size:0.84rem;">No matches.</div>`;
    cmdResults.querySelectorAll('.cmd-item').forEach(el => el.addEventListener('click', () => { closeModal(cmdModal); hits[Number(el.dataset.i)].action(); }));
  };
  document.getElementById('cmdBtn').addEventListener('click', () => { cmdInput.value = ''; renderCmd(''); openModalEl(cmdModal); setTimeout(() => cmdInput.focus(), 50); });
  cmdInput.addEventListener('input', () => renderCmd(cmdInput.value));
  cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeModal(cmdModal); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); document.getElementById('cmdBtn').click(); }
    if (e.key === 'Escape') [projectModal, cmdModal, lightboxModal].forEach(closeModal);
  });

  /* ---------- GALLERY (REAL LINKEDIN PHOTOS + UPLOAD) ---------- */
  const galleryGrid = document.getElementById('galleryGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  document.getElementById('closeLightbox').addEventListener('click', () => closeModal(lightboxModal));
  lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeModal(lightboxModal); });

  let gallery = (() => {
    try { const s = JSON.parse(localStorage.getItem('ap_gallery_v6') || 'null'); return Array.isArray(s) && s.length === DEFAULT_GALLERY.length ? s : DEFAULT_GALLERY.map(x => ({ ...x })); }
    catch { return DEFAULT_GALLERY.map(x => ({ ...x })); }
  })();
  const saveGallery = () => { try { localStorage.setItem('ap_gallery_v6', JSON.stringify(gallery)); } catch (_) {} };

  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = gallery.map((item, i) => `
      <div>
        <div class="gallery-slot ${item.src ? 'has-media' : ''}" data-gi="${i}">
          ${item.src
            ? (item.kind === 'video'
                ? `<video src="${item.src}" muted playsinline></video>`
                : `<img src="${item.src}" data-fallback="${item.fb || ''}" alt="${item.caption}" loading="lazy" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}else{this.style.display='none';}" />`)
            : `<span style="font-size:0.8rem;color:var(--ink-3);">+ Add photo/video</span>`}
          ${item.src ? `<button class="gallery-remove" data-rm="${i}" title="Replace / clear">✕</button>` : ''}
          <input type="file" accept="image/*,video/*" hidden />
        </div>
        <input class="gallery-caption" type="text" data-gc="${i}" value="${(item.caption || '').replace(/"/g, '&quot;')}" />
      </div>`).join('');

    galleryGrid.querySelectorAll('.gallery-slot').forEach(slot => {
      const i = Number(slot.dataset.gi), inp = slot.querySelector('input');
      slot.addEventListener('click', (e) => {
        if (e.target.closest('[data-rm]')) return;
        const item = gallery[i];
        if (item.src) {
          document.getElementById('lightboxTitle').textContent = item.caption;
          document.getElementById('lightboxBody').innerHTML = item.kind === 'video'
            ? `<video src="${item.src}" controls autoplay style="max-height:84vh;max-width:100%;border-radius:8px;"></video>`
            : `<img src="${item.src}" data-fallback="${item.fb || ''}" alt="${item.caption}" style="max-height:84vh;max-width:100%;width:auto;height:auto;border-radius:8px;" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback)this.src=this.dataset.fallback;" />`;
          openModalEl(lightboxModal);
        } else {
          inp.click();
        }
      });
      inp.addEventListener('change', (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          gallery[i].src = r.result;
          gallery[i].fb = '';
          gallery[i].kind = f.type.startsWith('video/') ? 'video' : 'image';
          saveGallery(); renderGallery(); showToast('Updated photo');
        };
        r.readAsDataURL(f);
      });
    });
    galleryGrid.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation(); delete gallery[Number(b.dataset.rm)].src; saveGallery(); renderGallery();
    }));
    galleryGrid.querySelectorAll('[data-gc]').forEach(inp => inp.addEventListener('input', () => {
      gallery[Number(inp.dataset.gc)].caption = inp.value; saveGallery();
    }));
  }
  renderGallery();

  document.getElementById('resetGalleryBtn')?.addEventListener('click', () => {
    gallery = DEFAULT_GALLERY.map(x => ({ ...x }));
    localStorage.removeItem('ap_gallery_v6');
    renderGallery();
    showToast('Restored LinkedIn photos');
  });

  /* ---------- CONTACT FORM ---------- */
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('cfName').value.trim();
    const em = document.getElementById('cfEmail').value.trim();
    const sub = document.getElementById('cfSubject').value.trim();
    const msg = document.getElementById('cfMsg').value.trim();
    window.location.href = `mailto:abhipandey.4621@gmail.com?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(`${msg}\n\n—\n${n} (${em})`)}`;
    showToast('Opening mail client…');
  });
})();
