import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Terminal,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
  Lock,
  Layers,
} from 'lucide-react';

const eventHouseScreenshots = [
  {
    id: 'landing',
    label: 'Landing',
    src: '/projects/eventhouse-landing.webp',
    alt: 'EventHouse landing page for A1 Decoration showing AI-driven event management and GST-compliant quotes',
    caption: 'Customer storefront for A1 Decoration with package discovery and transparent GST messaging',
  },
  {
    id: 'catalog',
    label: 'Catalog & GST',
    src: '/projects/eventhouse-catalog.webp',
    alt: 'EventHouse equipment and decor catalog with stock badges and per-item GST rates',
    caption: 'Filterable equipment & decor catalog displaying category-wise GST rates and live inventory counts',
  },
  {
    id: 'booking',
    label: 'Booking Wizard',
    src: '/projects/eventhouse-booking.webp',
    alt: 'EventHouse 3-step booking wizard showing occasion type selection and booking summary sidebar',
    caption: 'Multi-step event configurator capturing occasion type, venue area, guest count, and dates',
  },
  {
    id: 'ai-quote',
    label: 'AI Quotation',
    src: '/projects/eventhouse-ai-quote.webp',
    alt: 'EventHouse AI Smart Quotation Assistant displaying itemized suggestions, GST calculation, and fallback engine status',
    caption: 'Smart quotation engine generating itemized recommendations with decimal-safe GST totals and fallback resilience',
  },
];

const eventHouseHighlights = [
  'Server-side price and GST calculation implemented using decimal-safe math',
  'Atomic invoice numbering (INV-YYYY-#####) tested under concurrent requests',
  'Booking state machine with tested valid and invalid status transitions',
  'Role-based access control enforced on the server for customer and vendor staff flows',
  'Google Gemini AI quotation with a tested 4-trigger fallback (API error, timeout, rate limit, schema failure)',
  'Automated Jest test suite and GitHub Actions CI pipeline; payments run in Razorpay test mode',
];

const eventHouseTech = [
  'Next.js',
  'React',
  'TypeScript',
  'NestJS',
  'PostgreSQL (Supabase)',
  'Prisma',
  'Google Gemini API',
  'Razorpay (Test Mode)',
  'PDFKit',
  'JWT + bcrypt',
  'Jest',
  'GitHub Actions',
  'Vercel',
];

const secondaryProjects = [
  {
    id: 'traintrack',
    category: 'Institutional Web Platform',
    title: 'TrainTrack — Placement Coordination Dashboard',
    description:
      'Role-based placement coordination portal built for Training & Placement workflows at DYPCET, supporting officer, coordinator, and student dashboards with authentication and placement analytics charts.',
    image: '/projects/traintrack-portal.webp',
    imageAlt: 'TrainTrack sign-in portal for D.Y. Patil College of Engineering and Technology Training & Placement Cell',
    tech: [
      'Next.js App Router',
      'React',
      'TypeScript',
      'NextAuth.js',
      'MongoDB',
      'Mongoose',
      'Recharts',
      'Tailwind CSS',
    ],
    liveUrl: 'https://train-track-neon.vercel.app/',
    githubUrl: 'https://github.com/Pratikravan3030/Train-Track',
  },
  {
    id: 'habit-tracker',
    category: 'Full-Stack Web Application',
    title: 'Gamified Habit Tracker',
    description:
      'Full-stack habit tracking application with JWT authentication and Chart.js progress analytics, deployed with a React + Vite frontend on Vercel and a TypeScript + Express.js + MongoDB API on Render.',
    image: '/projects/habit-tracker-auth.webp',
    imageAlt: 'Gamified Habit Tracker login interface with dark gradient UI',
    tech: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'TypeScript',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Chart.js',
    ],
    liveUrl: 'https://habit-tracker-project-sandy.vercel.app/',
    githubUrl: 'https://github.com/Pratikravan3030/Habit-Tracker-Project',
  },
];

export default function Projects() {
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  // State for Dynamic Prompt Generator
  const [taskType, setTaskType] = useState('Code Generation');
  const [tone, setTone] = useState('Technical');
  const [topic, setTopic] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);

  const activeShot = eventHouseScreenshots[activeShotIdx];

  const generatePrompt = (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      setGeneratedPrompt('Please enter a topic to generate a structured prompt.');
      return;
    }

    const clearPrompt = `### Prompt Structure (CLEAR Framework)

1. CONCISE CONTEXT (Objective)
You are an expert AI system specializing in ${taskType.toLowerCase()}. Your task is to address the topic: "${topic}". Maintain a ${tone.toLowerCase()} tone throughout the execution.

2. LOGICAL PROCESS (Steps to follow)
Provide your output by following these phases:
- Phase A: Analyze the core requirements of "${topic}".
- Phase B: Outline the architecture or methodology.
- Phase C: Detail the implementation with clear explanations.
- Phase D: Summarize key takeaways and edge cases.

3. EXPLICIT OUTPUT (Constraints & Formatting)
- Formatting: Use Markdown headers, lists, and tables where helpful.
- Tone: Keep the response ${tone.toLowerCase()} and concise.
- Code (if applicable): Provide clean, well-commented code blocks.

4. ADAPTIVE INSTRUCTIONS (Edge Cases)
- Call out assumptions if the prompt has ambiguity.
- Favor standard, maintainable approaches and note trade-offs.

5. REFLECTIVE REVIEW
Verify all requirements for "${topic}" are covered and logically consistent before finalizing.`;

    setGeneratedPrompt(clearPrompt);
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-brand-border/50 relative reveal">
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span aria-hidden="true">&gt;</span> 03. PROJECTS.log
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Featured <span className="text-brand-accent">Projects</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3" aria-hidden="true" />
        </div>

        <div className="space-y-12">
          {/* 1. FEATURED CASE STUDY: AI-Powered Event Management System */}
          <article className="p-6 sm:p-8 rounded-xl card-surface text-left space-y-8">
            {/* Header & Links */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent font-semibold">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Featured Case Study</span>
                  </span>
                  <span className="text-gray-300">
                    Final-Year CSE Project (2026–27) · Team of 4 · Built for a single event decoration business
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white font-mono tracking-tight">
                  AI-Powered Event Management, Smart Quotation &amp; Automated GST Invoicing System
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="https://ai-powered-event-management-house-1.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-md bg-brand-accent hover:bg-brand-accent-dim text-[#05070c] font-mono text-xs font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span
                  className="min-h-[44px] px-3.5 py-2 rounded-md border border-brand-border bg-brand-bg/80 text-gray-300 font-mono text-xs inline-flex items-center gap-1.5"
                  title="Source repository is currently private"
                >
                  <Lock className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                  <span>Private Team Repo</span>
                </span>
              </div>
            </div>

            {/* Interactive Screenshot Showcase + Case Study Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Screenshot Viewer */}
              <div className="lg:col-span-7 space-y-3">
                <div className="rounded-lg border border-brand-border bg-brand-bg overflow-hidden shadow-xl">
                  {/* Browser Bar */}
                  <div className="px-3.5 py-2.5 bg-brand-bg border-b border-brand-border flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/75" />
                    </div>
                    <span className="font-mono text-[11px] text-gray-300 truncate">
                      ai-powered-event-management-house-1.onrender.com
                    </span>
                    <span className="font-mono text-[11px] text-brand-accent shrink-0">
                      {activeShotIdx + 1}/{eventHouseScreenshots.length}
                    </span>
                  </div>

                  {/* Fixed Aspect Ratio Image Container */}
                  <div className="aspect-[16/10] w-full bg-[#090d16] overflow-hidden">
                    <img
                      src={activeShot.src}
                      alt={activeShot.alt}
                      width="960"
                      height="600"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Screenshot Caption + Switcher Tabs */}
                <p className="text-xs text-gray-300 font-mono leading-relaxed">{activeShot.caption}</p>
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="EventHouse screenshots">
                  {eventHouseScreenshots.map((shot, idx) => {
                    const selected = idx === activeShotIdx;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveShotIdx(idx)}
                        className={`min-h-[40px] px-3 py-1.5 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-brand-accent/15 border border-brand-accent text-brand-accent font-semibold'
                            : 'bg-brand-bg border border-brand-border text-gray-300 hover:border-brand-accent/50 hover:text-white'
                        }`}
                      >
                        {shot.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Problem / Solution / Outcome Summary */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-lg border border-brand-border bg-brand-bg/70 space-y-1.5">
                  <div className="font-mono text-xs text-brand-accent uppercase tracking-wider">Problem</div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Preparing itemized decoration quotes, applying multi-rate GST accurately, and coordinating booking approvals manually is error-prone without a unified customer and vendor system.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-brand-border bg-brand-bg/70 space-y-1.5">
                  <div className="font-mono text-xs text-brand-accent uppercase tracking-wider">Solution</div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Customers browse the catalog, configure an event (occasion, area, items), receive an AI-generated smart quotation with GST breakdown, book, pay online (Razorpay test mode), and download a GST invoice PDF; vendor staff manage inventory, approve/modify/reject bookings, and issue invoices from a role-based dashboard alongside a past-work photo gallery and verified customer reviews.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-brand-border bg-brand-bg/70 space-y-2.5">
                  <div className="font-mono text-xs text-brand-accent uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Outcome &amp; Engineering Highlights</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-gray-200">
                    {eventHouseHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true">
                          &rsaquo;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Tech Chips */}
            <div className="pt-2 border-t border-brand-border/60 flex flex-wrap gap-2">
              {eventHouseTech.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-brand-bg text-cyan-200 border border-brand-accent/25"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* 2 & 3. TRAINTRACK & GAMIFIED HABIT TRACKER */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="p-6 rounded-xl card-surface flex flex-col justify-between text-left space-y-5 hover:-translate-y-1"
              >
                <div className="space-y-5">
                  {/* Fixed Aspect Ratio Screenshot */}
                  <div className="rounded-lg border border-brand-border bg-brand-bg overflow-hidden">
                    <div className="aspect-[16/10] w-full bg-[#090d16] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="960"
                        height="600"
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Header */}
                  <div className="space-y-1.5">
                    <div className="font-mono text-xs text-brand-accent flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{project.category}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white font-mono tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-300 leading-relaxed">{project.description}</p>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-brand-bg text-cyan-200 border border-brand-accent/25"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-brand-border/60 flex flex-wrap gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2 rounded-md bg-brand-accent hover:bg-brand-accent-dim text-[#05070c] font-mono text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2 rounded-md border border-brand-border bg-brand-bg hover:border-brand-accent text-gray-200 hover:text-brand-accent font-mono text-xs inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* 4. DYNAMIC PROMPT GENERATOR (Embedded Interactive Utility, no external link) */}
          <article className="p-6 sm:p-8 rounded-xl card-surface flex flex-col text-left space-y-6">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-brand-accent flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interactive Web Utility</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">
                Dynamic Prompt Generator
              </h3>
            </div>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-3xl">
              An interactive browser-based utility implementing the CLEAR Prompt Engineering framework. Choose a task type, tone, and topic below to generate structured, copy-ready LLM instructions directly in the browser.
            </p>

            <div className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'JavaScript', 'React', 'CLEAR Framework'].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-brand-bg text-cyan-200 border border-brand-accent/25"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Interactive Demo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 border border-brand-border bg-brand-bg/70 rounded-lg">
              <form onSubmit={generatePrompt} className="lg:col-span-5 space-y-4 font-mono text-xs">
                <div>
                  <label htmlFor="prompt-task-type" className="block text-gray-200 mb-1.5 font-semibold">
                    Task Type
                  </label>
                  <select
                    id="prompt-task-type"
                    value={taskType}
                    onChange={(e) => setTaskType(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border border-brand-border bg-brand-card text-white text-xs"
                  >
                    <option value="Summarization">Summarization</option>
                    <option value="Code Generation">Code Generation</option>
                    <option value="Creative Writing">Creative Writing</option>
                    <option value="Data Analysis">Data Analysis</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="prompt-tone" className="block text-gray-200 mb-1.5 font-semibold">
                    Tone / Style
                  </label>
                  <select
                    id="prompt-tone"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border border-brand-border bg-brand-card text-white text-xs"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Formal">Formal</option>
                    <option value="Casual">Casual</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="prompt-topic" className="block text-gray-200 mb-1.5 font-semibold">
                    Topic / Core Request
                  </label>
                  <input
                    id="prompt-topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. REST API rate limiting"
                    className="w-full min-h-[44px] px-3 py-2 rounded-md border border-brand-border bg-brand-card text-white text-xs placeholder:text-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-md bg-brand-accent hover:bg-brand-accent-dim text-[#05070c] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Generate Prompt
                </button>
              </form>

              <div className="lg:col-span-7 flex flex-col h-[270px] bg-brand-card border border-brand-border rounded-md overflow-hidden">
                <div className="px-4 py-2.5 border-b border-brand-border bg-brand-bg/90 flex items-center justify-between">
                  <span className="font-mono text-xs text-gray-300">CLEAR_PROMPT.txt</span>
                  {generatedPrompt && (
                    <button
                      type="button"
                      onClick={copyToClipboard}
                      className="text-gray-200 hover:text-brand-accent flex items-center gap-1.5 text-xs font-mono transition-colors cursor-pointer px-2 py-1"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400 font-semibold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-left text-gray-200 whitespace-pre-wrap select-text">
                  {generatedPrompt ? (
                    generatedPrompt
                  ) : (
                    <span className="text-gray-400">
                      Configure the parameters and click &ldquo;Generate Prompt&rdquo; to preview the structured prompt output.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
