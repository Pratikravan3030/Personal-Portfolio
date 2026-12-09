import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ArrowRight, GitBranch, Terminal as TermIcon, GraduationCap } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

export default function Hero() {
  const [terminalHistory, setTerminalHistory] = useState([
    { text: "System initialized. Welcome to Pratik's portfolio shell.", type: 'system' },
    { text: 'Type "help" or click a quick command below.', type: 'muted' },
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const handleCommandSubmit = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    if (!trimmedCmd) return;

    let response = [];
    switch (trimmedCmd) {
      case 'help':
        response = [
          { text: 'Available commands:', type: 'system' },
          { text: '  bio       - Education and engineering focus', type: 'info' },
          { text: '  projects  - Highlighted software builds', type: 'info' },
          { text: '  lecture   - Git & GitHub expert lecture at DYPCET', type: 'info' },
          { text: '  skills    - Core languages, frameworks & databases', type: 'info' },
          { text: '  contact   - Email, GitHub, and LinkedIn', type: 'info' },
          { text: '  clear     - Clear terminal output', type: 'info' },
        ];
        break;
      case 'bio':
      case 'cat bio.md':
        response = [
          { text: '[bio.md]', type: 'system' },
          { text: 'Pratik Ravan · B.E. CSE (Target 2027) @ DYPCET · CGPA 8.76', type: 'info' },
          { text: 'Full-stack developer building Next.js, React, NestJS & Node.js systems', type: 'info' },
          { text: 'with PostgreSQL/Prisma and MongoDB/Mongoose.', type: 'info' },
          { text: 'Deputy Chief Student Coordinator, Training & Placement Cell.', type: 'success' },
        ];
        break;
      case 'projects':
        response = [
          { text: 'SHIPPED PROJECTS:', type: 'system' },
          { text: '1. EventHouse — AI Quotation & GST Invoicing (Next.js, NestJS, PostgreSQL)', type: 'success' },
          { text: '2. TrainTrack — T&P Coordination Portal (Next.js App Router, MongoDB)', type: 'success' },
          { text: '3. Gamified Habit Tracker (React, Vite, Express, TypeScript, MongoDB)', type: 'success' },
          { text: '4. Dynamic Prompt Generator (CLEAR Framework web tool)', type: 'info' },
        ];
        break;
      case 'lecture':
        response = [
          { text: '[spotlight: git-and-github-lecture]', type: 'system' },
          { text: 'Delivered an expert lecture on Git & GitHub to second-year (SY)', type: 'success' },
          { text: 'engineering students at DYPCET.', type: 'success' },
        ];
        break;
      case 'skills':
        response = [
          { text: 'CORE STACK:', type: 'system' },
          { text: '  Frontend : Next.js, React, TypeScript, Tailwind CSS', type: 'info' },
          { text: '  Backend  : NestJS, Node.js, Express.js, JWT, PDFKit', type: 'info' },
          { text: '  Data     : PostgreSQL (Supabase), Prisma, MongoDB, Mongoose', type: 'info' },
          { text: '  Ops/AI   : GitHub Actions, Jest, Google Gemini API, AWS (studying)', type: 'info' },
        ];
        break;
      case 'contact':
        response = [
          { text: 'CONTACT:', type: 'system' },
          { text: '  Email    : pratikravan0430@gmail.com', type: 'info' },
          { text: '  GitHub   : github.com/Pratikravan3030', type: 'info' },
          { text: '  LinkedIn : linkedin.com/in/pratik-ravan-ba5a34348', type: 'info' },
        ];
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        response = [
          { text: `Command not found: "${cmd}". Type "help" for available commands.`, type: 'error' },
        ];
    }

    setTerminalHistory((prev) => [
      ...prev,
      { text: `guest@pratikravan:~$ ${cmd}`, type: 'input' },
      ...response,
    ]);
    setTerminalInput('');
  };

  const handleTerminalFormSubmit = (e) => {
    e.preventDefault();
    handleCommandSubmit(terminalInput);
  };

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-2rem)] pt-28 pb-16 flex flex-col justify-center relative bg-grid-pattern"
    >
      {/* Subtle radial accent glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-brand-accent/6 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left: Primary Intro */}
        <div className="lg:col-span-7 text-left space-y-6">
          <div className="hero-stagger hero-delay-1 inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-accent/30 bg-brand-accent/8 text-brand-accent text-xs font-mono tracking-wide">
            <GraduationCap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>B.E. Computer Science (2027) · DYPCET · 8.76 CGPA</span>
          </div>

          <div className="space-y-3 hero-stagger hero-delay-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Hi, I&apos;m <span className="text-brand-accent glow-text">Pratik Ravan</span>
            </h1>
            <p className="text-lg sm:text-2xl font-mono font-medium text-gray-200">
              Full Stack Developer <span className="text-brand-accent" aria-hidden="true">/</span> Computer Science Student
            </p>
          </div>

          <p className="hero-stagger hero-delay-3 text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            I engineer full-stack web applications with TypeScript, Next.js, NestJS, Node.js, PostgreSQL, and MongoDB — focusing on server-side correctness, clean APIs, and dependable user workflows.
          </p>

          {/* Early Spotlight Highlight */}
          <div className="hero-stagger hero-delay-3">
            <a
              href="#lecture"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('lecture');
              }}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-brand-border bg-brand-card/90 hover:border-brand-accent/50 text-xs sm:text-sm text-gray-200 transition-colors group"
            >
              <GitBranch className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
              <span>
                Delivered an <strong className="text-white font-semibold">Expert Lecture on Git &amp; GitHub</strong> to SY Engineering students at DYPCET
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-accent shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          {/* Primary CTAs & Social Links */}
          <div className="hero-stagger hero-delay-4 flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-md bg-brand-accent hover:bg-brand-accent-dim text-[#05070c] font-mono text-sm font-bold inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-brand-accent/15"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-md border border-brand-border bg-brand-card hover:border-brand-accent/60 text-gray-100 hover:text-brand-accent font-mono text-sm font-semibold inline-flex items-center transition-colors"
            >
              Contact
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href="https://github.com/Pratikravan3030"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-brand-border bg-brand-card text-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/pratik-ravan-ba5a34348"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-brand-border bg-brand-card text-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="mailto:pratikravan0430@gmail.com"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-brand-border bg-brand-card text-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors"
                aria-label="Email Pratik Ravan"
                title="Email Pratik Ravan"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Interactive Terminal Widget */}
        <div className="lg:col-span-5 w-full hero-stagger hero-delay-5">
          <div
            onClick={() => inputRef.current?.focus()}
            className="w-full card-surface rounded-lg overflow-hidden shadow-2xl terminal-overlay flex flex-col h-[380px] cursor-text"
          >
            {/* Window Chrome */}
            <div className="bg-brand-bg/95 border-b border-brand-border px-4 py-3 flex items-center justify-between">
              <div className="flex space-x-1.5" aria-hidden="true">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-300 font-mono">
                <TermIcon className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                <span>guest@pratikravan: ~</span>
              </div>
              <div className="w-10" aria-hidden="true" />
            </div>

            {/* Output History */}
            <div
              ref={terminalBodyRef}
              className="flex-1 p-4 overflow-y-auto font-mono text-xs sm:text-sm text-left space-y-1.5 select-text"
              aria-live="polite"
            >
              {terminalHistory.map((item, idx) => (
                <div
                  key={idx}
                  className={
                    item.type === 'error'
                      ? 'text-red-400'
                      : item.type === 'success'
                        ? 'text-emerald-300'
                        : item.type === 'info'
                          ? 'text-cyan-200'
                          : item.type === 'muted'
                            ? 'text-gray-400'
                            : item.type === 'input'
                              ? 'text-brand-accent font-semibold pt-1'
                              : 'text-gray-200'
                  }
                >
                  {item.text}
                </div>
              ))}
            </div>

            {/* Quick Command Suggestions */}
            <div className="px-4 py-2 border-t border-brand-border/60 bg-brand-bg/70 flex flex-wrap gap-1.5 items-center">
              <span className="text-[11px] text-gray-400 font-mono mr-1">Try:</span>
              {['bio', 'projects', 'lecture', 'skills'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCommandSubmit(cmd);
                  }}
                  className="px-2.5 py-1 rounded border border-brand-border bg-brand-card hover:border-brand-accent text-gray-200 hover:text-brand-accent font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Command Input */}
            <form
              onSubmit={handleTerminalFormSubmit}
              className="bg-brand-bg/95 border-t border-brand-border px-4 py-3 flex items-center gap-2"
            >
              <label htmlFor="hero-terminal-input" className="sr-only">
                Interactive terminal command input
              </label>
              <span className="font-mono text-brand-accent text-xs sm:text-sm select-none shrink-0" aria-hidden="true">
                guest@pratik:~$
              </span>
              <input
                id="hero-terminal-input"
                ref={inputRef}
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                className="flex-1 min-w-0 bg-transparent text-white font-mono text-xs sm:text-sm border-none outline-none focus-visible:outline-none p-0 placeholder:text-gray-400"
                placeholder="Type help..."
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
