// Single source of truth: the React site and the agent files (llms.txt, .md, profile.json) all read this.
export const person = {
  name: 'Sarthak Viche',
  role: 'Software engineer, AI systems',
  status: 'Third-year B.Tech IT student at VIT Pune, open to tech roles',
  location: 'Pune, India',
  email: 'sarthakviche@gmail.com',
  github: 'https://github.com/sarthakviche',
  linkedin: 'https://www.linkedin.com/in/sarthakviche/',
  instagram: 'https://www.instagram.com/sarthak.viche/',
  resume: 'https://drive.google.com/file/d/1v1Hd5d-ENZFwhUv3HtthtHAw1vdoHoS4/view?usp=sharing',
  intro: 'AI systems for work that can’t afford to be wrong.',
  statement:
    'Models are good at reading messy language and bad at being accountable. So the models interpret, while the sums, the rules and the final decisions stay with code and people.',
  about: [
    'I’m a third-year Information Technology student at VIT Pune. I like problems where a mistake has a cost: a wrong tax line, an unapproved HR decision, a missed regulatory circular.',
    'Outside the terminal I shoot film and edit video. A darkroom teaches you what debugging does: change one thing, wait, look closely.',
  ],
  stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'TypeScript', 'Next.js', 'Docker', 'SQLAlchemy', 'pytest'],
};

// What a recruiter sees after "I’m a recruiter". `order` ranks the projects for that role; each project's
// `proof[role]` says what it demonstrates. The first three are shown. Shareable as /?role=backend
export const roles = [
  {
    id: 'ai',
    label: 'AI engineer',
    roles: 'AI engineer roles',
    body: 'I keep models to the work they are good at, check what they return, and plan for the day they fail.',
    order: ['haatsetu', 'relay', 'munim', 'belfort', 'sera'],
  },
  {
    id: 'backend',
    label: 'Backend engineer',
    roles: 'backend engineer roles',
    body: 'Transactions, tenancy, idempotency and audit trails: the parts nobody sees until they break.',
    order: ['relay', 'munim', 'haatsetu', 'sera', 'belfort'],
  },
  {
    id: 'fullstack',
    label: 'Full-stack engineer',
    roles: 'full-stack engineer roles',
    body: 'I design the interface, build it and connect it to an API I also worked on.',
    order: ['haatsetu', 'belfort', 'relay', 'munim', 'sera'],
  },
  {
    id: 'fintech',
    label: 'Fintech and data',
    roles: 'fintech and data roles',
    body: 'Tax, pricing, market research and compliance, where every figure needs a reason behind it.',
    order: ['belfort', 'munim', 'sera', 'haatsetu', 'relay'],
  },
];

// Smaller builds that widen the picture.
export const more = [
  {
    name: 'CyberShield AI',
    field: 'Security',
    line: 'Investigates suspicious domains, emails and IPs, and maps fraud rings as a network graph. Transactions are simulated.',
    stack: 'TanStack Start, Supabase, AI SDK',
    image: '/work/cybershield.webp',
    url: 'https://github.com/sarthakviche/cybershield-ai',
  },
  {
    name: 'AML analytics',
    field: 'Data science',
    line: 'Five notebooks and a dashboard that trace money-laundering patterns through synthetic bank transfers.',
    stack: 'Python, Streamlit, Docker, CI/CD',
    image: '/work/aml.webp',
    url: 'https://aml-financial-crime-analytics.vercel.app',
  },
  {
    name: 'what the flick',
    field: 'Desktop AI',
    line: 'A Windows study buddy. Hold a key, ask about the slide on your screen, and hear it explained.',
    stack: 'Electron, Gemini, local speech',
    image: '/work/flick.webp',
    url: 'https://github.com/sarthakviche/what-the-flick-is-this',
  },
];

export const projects = [
  {
    slug: 'haatsetu',
    name: 'HaatSetu',
    color: '#EFECE4',
    ink: '#1D1714',
    logo: { mark: '/brand/haatsetu-mark.svg', word: '/brand/haatsetu-wordmark.svg', alt: 'HaatSetu' },
    media: { video: '/work/haatsetu-film.mp4', film: '/work/haatsetu-film-sound.mp4', strip: '/work/haatsetu-strip.webp', src: '/work/haatsetu.webp', alt: 'HaatSetu launch film: a phone showing a Kolhapuri chappal listing with its signed Craft Passport', w: 1280, h: 720 },
    space: 'Social impact · Voice-first commerce for artisans',
    audience: 'Indian artisans, and the buyers and programmes around them',
    solves: 'Selling online assumes typing, English, photography and pricing knowledge that many makers don’t have.',
    does: 'Turns a voice note and a photo into a product story, a clean image, a fair price and a signed Craft Passport.',
    kind: 'Voice-first marketing engine',
    line: 'A maker speaks. Her product gets a story, a fair price and proof.',
    summary:
      'An artisan describes her work in her own language and adds a photo. HaatSetu writes the listing, cleans up the image, works out a price that covers her labour and signs a Craft Passport any buyer can verify. Nothing is shared until she approves it.',
    role: 'Co-builder on Team Luminescence. My commits cover the web app and design, the voice and kit pipeline, the marketing backend and the buyer marketplace.',
    status: 'Live on the web, with an Android app. Built for AVISHKAAR Season 4. The API has 135 automated tests.',
    stack: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Gemini', 'FFmpeg', 'Android'],
    proof: {
      ai: 'One voice note becomes a validated listing in two languages. If a model is busy or retired, the next one takes over.',
      backend: 'One FastAPI service runs listings, pricing, background jobs and Ed25519-signed passports.',
      fullstack: 'A maker’s studio, public buyer pages, an officer console and an Android app, all on one API.',
      fintech: 'The price floor is plain arithmetic on materials and hours, so the market can never push it below her wage.',
    },
    problem:
      'A weaver may own a smartphone and use WhatsApp every day, and still find a seller form impossible: it wants typed English, good photos and a price she has no way to judge. So a trader sells the piece and keeps most of the value.',
    approach: [
      {
        title: 'Speech is the main input',
        body: 'The app asks one question at a time and follows up when an answer isn’t clear. Every listing is checked against a schema, because a model’s output can’t be trusted to respect limits.',
      },
      {
        title: 'The wage floor is arithmetic, not AI',
        body: 'Materials, plus hours at a fair wage, plus 12% overhead. A model trained on market prices would learn what artisans are paid today, which is the thing this project wants to change.',
      },
      {
        title: 'Proof that can’t be edited',
        body: 'Each Craft Passport is signed with Ed25519. The QR code carries the exact bytes that were signed, so changing the maker, the region or the hours breaks the signature.',
      },
      {
        title: 'Nothing goes out without her yes',
        body: 'An approval gate sits in front of every post, with an audit trail behind it.',
      },
    ],
    links: [
      { label: 'Check it out', url: 'https://haathsetu.vercel.app/landing' },
      { label: 'Source on GitHub', url: 'https://github.com/DevanshNarlawar06/Tech-4-Bharat-Haathsetu' },
    ],
  },
  {
    slug: 'munim',
    name: 'Munim',
    color: '#F26B21',
    ink: '#1A0E06',
    logo: { mark: '/brand/munim-mark.png', word: '/brand/munim-wordmark.png', alt: 'Munim.ai' },
    media: { video: '/work/munim-film.mp4', film: '/work/munim-film-sound.mp4', strip: '/work/munim-strip.webp', src: '/work/munim.webp', alt: 'Munim demo film: a chat message becomes a quotation, then a GST invoice with stock updated', w: 1280, h: 720 },
    space: 'Fintech · GST compliance for Indian small businesses',
    audience: 'Business owners and sales teams',
    solves: 'Orders arrive in casual chat, but billing has to be accurate and audit-ready.',
    does: 'Turns English or Hinglish messages into GST-compliant quotations and tax invoices, with stock and prices checked along the way.',
    kind: 'AI business agent',
    line: 'Plain-language GST invoicing for Indian small businesses.',
    summary:
      'Owners type in English or Hinglish, and Munim produces GST-compliant quotations and tax invoices, checks stock and prices, and generates branded PDFs.',
    role: 'Lead developer on a three-person team, across backend, frontend and deployment.',
    status: 'Hosted: the site and app are on Vercel, the API is on Render. Backend tests pass locally (316 passed, 4 skipped).',
    proof: {
      ai: 'The model only reads intent and entities. When it is unavailable, a rule-based parser takes over.',
      backend: 'Separate tenants, isolation tests that sweep new routes, and stock that updates atomically.',
      fullstack: 'A React chat and dashboard on FastAPI, through to branded PDF invoices.',
      fintech: 'CGST, SGST and IGST calculated with exact Decimal arithmetic, never by the model.',
    },
    stack: ['Python', 'FastAPI', 'LangGraph', 'Gemini', 'PostgreSQL', 'Supabase', 'React', 'Vite'],
    problem:
      'Small businesses take orders in chat but must bill with audit-ready accuracy. An LLM can understand “20 rods bhej do”, but it shouldn’t be trusted to calculate tax.',
    approach: [
      {
        title: 'The model never does the maths',
        body: 'The LLM only extracts intent and entities. CGST, SGST and IGST are calculated by deterministic Python using exact Decimal arithmetic, based on supplier and customer state codes.',
      },
      {
        title: 'It still works when the model doesn’t',
        body: 'A LangGraph state graph routes each message by intent, and a rule-based regex parser takes over when the model is unavailable.',
      },
      {
        title: 'Each business’s data stays its own',
        body: 'Sign-ups create separate tenants. Automated cross-tenant isolation tests sweep new routes, and PDF downloads need auth plus an ownership check.',
      },
      {
        title: 'Stock can’t silently drift',
        body: 'Converting a quotation into an invoice decrements stock atomically, with concurrency tests running against real Postgres.',
      },
    ],
    links: [
      { label: 'Check it out', url: 'https://munim-landing.vercel.app' },
      { label: 'Source on GitHub', url: 'https://github.com/sarthakviche/m1m-business-workflow-agent' },
    ],
  },
  {
    slug: 'relay',
    name: 'Relay',
    color: '#2F4BE8',
    ink: '#F4F3EE',
    kind: 'Governed workflow engine',
    space: 'HR tech · Governed AI workflows',
    audience: 'HR teams, managers and approvers',
    solves: 'HR work carries legal and financial risk, so handing it to an agent leaves nobody accountable.',
    does: 'Runs onboarding and exit workflows with AI agents, while people make the consequential calls and every action is policy-checked, audited and costed.',
    line: 'AI does the routine HR work. People keep the decisions that matter.',
    summary:
      'A governed HR services platform built for VoyageHack 4.0. Agents run onboarding and exit workflows, while every action is policy-checked, audited and costed in INR.',
    role: 'Co-builder on a two-person team.',
    status: 'Hackathon build in active development. The demo runs on mock TBO systems and synthetic data. The repository is public.',
    proof: {
      ai: 'Models sit behind a router that masks personal data, with labelled evals and offline fallbacks.',
      backend: 'Leased workers, an idempotency ledger and a hash-chained audit log, all in Postgres.',
      fullstack: 'A Next.js console for approvals, audits and employees, wired to the real engine.',
      fintech: 'Every step records its cost in INR, in the same transaction as its audit event.',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker', 'CEL', 'Slack'],
    problem:
      'HR work is full of decisions with legal, financial and human consequences. Handing a whole workflow to an agent means nobody can say who approved what, or why.',
    approach: [
      {
        title: 'The orchestrator is never a model',
        body: 'Workflows are versioned YAML with six typed step kinds: rule, connector, skill, human, wait and parallel. The engine interprets them, and models only do bounded skill steps.',
      },
      {
        title: 'Policy runs before every action',
        body: 'Each step calls authorize() and leaves a Decision row: ALLOW, REQUIRE_HUMAN or DENY. Reserved decisions, such as accepting a resignation, can never be granted to an agent by configuration.',
      },
      {
        title: 'Crashes don’t lose work',
        body: 'Workers lease steps with FOR UPDATE SKIP LOCKED, so another worker picks up a step when a lease expires. External side effects go through an idempotency ledger.',
      },
      {
        title: 'Everything leaves evidence',
        body: 'One Postgres transaction updates the step, writes a hash-chained audit event and records its cost, so the three can’t disagree.',
      },
    ],
    links: [{ label: 'Source on GitHub', url: 'https://github.com/DevanshNarlawar06/voyagehack-relay' }],
  },
  {
    slug: 'belfort',
    name: 'Belfort',
    color: '#F6C32C',
    ink: '#17130A',
    logoMark: '/brand/belfort-logo.png',
    media: { src: '/work/belfort.webp', alt: 'A Belfort research report with a candlestick chart, a rule-based label, the main risk and the price that would prove the view wrong', w: 1440, h: 900 },
    space: 'Fintech · Market education for Indian stocks',
    audience: 'First-time investors in India',
    solves: 'Beginners meet stock tips on WhatsApp and Telegram long before they can judge them.',
    does: 'Teaches how the market works, lets people practise with virtual points, and explains any NSE stock with the same fixed rules every time.',
    kind: 'Open-source desktop app',
    line: 'The practice room for Indian stocks, not the tip line.',
    summary:
      'Belfort is a free, open-source desktop app: short lessons, a paper-trading account, and a research report whose every condition is written in plain English. It runs on your own computer, with no account and no telemetry.',
    role: 'Creator and co-developer. I built the first version, then worked on the lessons, interface, languages and installer with one collaborator.',
    status: '0.2.0 beta for Windows, MIT licensed. Educational only: it never gives buy or sell advice.',
    stack: ['Python', 'JavaScript', 'Docker', 'GitHub Actions', 'Gemini', 'Ollama'],
    proof: {
      ai: 'Rules decide and AI explains. The label comes from tested code: same inputs, same answer.',
      backend: 'A local-first Python app with CI on Windows and Linux, and no server to trust.',
      fullstack: 'Lessons, paper trading, charts and research in one app, in eight languages.',
      fintech: 'Seven fixed conditions per stock. Chart patterns had a weak edge in a five-year backtest, so they don’t affect the label.',
    },
    problem:
      'A “sure” tip is easy to find and hard to judge. Acting on one without knowing the risk is expensive, and most tools for beginners hand out signals instead of teaching people to question them.',
    approach: [
      {
        title: 'Same inputs, same label',
        body: 'A seven-condition checklist in plain, tested code produces every label. A concern about the business can lower it, never raise it.',
      },
      {
        title: 'Evidence before features',
        body: 'A five-year backtest on 47 large NSE stocks found only a weak, mixed edge for chart patterns. Belfort shows them with that evidence and leaves them out of the label.',
      },
      {
        title: 'Every view can be proved wrong',
        body: 'Each report names the main risk and the price at which the idea no longer holds. Position sizes always round down, so the planned loss stays within the stated risk.',
      },
      {
        title: 'Private by default',
        body: 'It runs locally, with no Belfort server. The AI explainer is optional and works with your own key or a local Ollama model.',
      },
    ],
    links: [
      { label: 'Check it out', url: 'https://belfort-ai-learn.vercel.app/' },
      { label: 'Source on GitHub', url: 'https://github.com/sarthakviche/belfort' },
    ],
  },
  {
    slug: 'sera',
    media: { src: '/work/sera.webp', alt: 'SERA reading a sample SEBI circular, with the extracted obligation and changes beside it', w: 1440, h: 768 },
    name: 'SERA',
    color: '#06291A',
    logoFull: { src: '/brand/sera-logo.png', alt: 'SERA, Securities Engine for Regulatory Action' },
    space: 'RegTech · Securities compliance (SEBI)',
    audience: 'Compliance teams',
    solves: 'Finding, reading and acting on each new regulatory circular is slow, manual work.',
    does: 'Monitors SEBI, structures new circulars from PDF into clean data, and tracks the resulting obligations through to implementation.',
    ink: '#F4F3EE',
    kind: 'Regulatory compliance platform',
    line: 'From dense SEBI circulars to tracked compliance work.',
    summary:
      'SERA, the Securities Engine for Regulatory Action, monitors SEBI, fetches new circulars, structures their PDFs and helps compliance teams turn obligations into implementation plans.',
    role: 'Team member. Built the analysis engine with its approval gates and audit log, the email notifications and the implementation tracker.',
    status: 'Team prototype with a recorded demo. Not deployed.',
    proof: {
      ai: 'Circulars are parsed into clean structure before any model is asked to interpret them.',
      backend: 'Scraping, PDF ingestion and notifications in one pipeline. I built the email notifications.',
      fullstack: 'A React and TypeScript workspace. I built the implementation tracker.',
      fintech: 'Follows a SEBI circular from publication to a named owner and a finished task.',
    },
    stack: ['Python', 'FastAPI', 'Playwright', 'React', 'TypeScript', 'Docker'],
    problem:
      'Compliance teams have to find each new circular, read it closely, work out what applies to them and then make sure someone acts on it. Most of that is manual.',
    approach: [
      {
        title: 'Fetch at the source',
        body: 'A Playwright scraper collects the latest circulars from SEBI’s website and downloads the PDFs.',
      },
      {
        title: 'Structure before interpreting',
        body: 'The ingestion pipeline extracts layout, headings, numbering and clauses into clean JSON before any later stage touches the text.',
      },
      {
        title: 'Close the loop',
        body: 'An implementation tracker follows obligations through to completion, and email notifications tell people when action is needed.',
      },
    ],
    links: [{ label: 'Source on GitHub', url: 'https://github.com/sarthakviche/SERA-Securities-Engine-for-Regulatory-Action' }],
  },
];
