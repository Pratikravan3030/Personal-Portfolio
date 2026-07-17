import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ArrowDown, Terminal as TermIcon, Sparkles } from 'lucide-react';

export default function Hero() {
  const [terminalHistory, setTerminalHistory] = useState([
    { text: 'System initialized. Welcome to Pratik\'s terminal.', type: 'system' },
    { text: 'Type "help" to see available commands or click the shortcut buttons below.', type: 'system' }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    // Auto scroll to bottom of terminal when history changes
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const handleCommandSubmit = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    if (!trimmedCmd) return;

    let response = [];
    switch (trimmedCmd) {
      case 'help':
        response = [
          { text: 'Available commands:', type: 'system' },
          { text: '  cat bio.md    - Display biography', type: 'info' },
          { text: '  skills        - Print core technical skills', type: 'info' },
          { text: '  npm run dev   - Simulate running the habit tracker engine', type: 'info' },
          { text: '  contact       - View contact info & links', type: 'info' },
          { text: '  clear         - Clear terminal screen', type: 'info' }
        ];
        break;
      case 'cat bio.md':
      case 'bio':
        response = [
          { text: '[bio.md]', type: 'system' },
          { text: '---------------------------------------------------------', type: 'muted' },
          { text: 'Computer Science & IT student focusing on Full Stack Dev.', type: 'info' },
          { text: 'Passionate about building scalable backend architectures,', type: 'info' },
          { text: 'practical tools, and system optimization.', type: 'info' },
          { text: 'I like figuring out how things scale, break, and heal.', type: 'info' },
          { text: '---------------------------------------------------------', type: 'muted' }
        ];
        break;
      case 'skills':
        response = [
          { text: 'TECHNICAL SKILLS:', type: 'system' },
          { text: '=========================================', type: 'muted' },
          { text: 'Frontend  [██████████] React, TS, Tailwind, JS', type: 'success' },
          { text: 'Backend   [█████████░] Node.js, Express, REST APIs', type: 'success' },
          { text: 'Databases [████████░░] MongoDB, PostgreSQL', type: 'success' },
          { text: 'Tools     [█████████░] Git, Docker, CI/CD', type: 'success' },
          { text: '=========================================', type: 'muted' }
        ];
        break;
      case 'npm run dev':
      case 'dev':
        response = [
          { text: '> habit-tracker-api@1.0.0 dev', type: 'muted' },
          { text: '> ts-node-dev --respawn --transpile-only src/server.ts', type: 'muted' },
          { text: '', type: 'system' },
          { text: '[info] Starting habit-tracker-api in development mode...', type: 'system' },
          { text: '[info] Connecting to MongoDB at mongodb://127.0.0.1/habits...', type: 'system' },
          { text: '[success] Database connected successfully! 🍃', type: 'success' },
          { text: '[info] Initializing Redis cache store...', type: 'system' },
          { text: '[success] Redis Client connected! Cache initialized ⚡', type: 'success' },
          { text: '[info] Starting server-side habit engine...', type: 'system' },
          { text: '[success] Habit engine scheduler started (interval: 24h) ⏰', type: 'success' },
          { text: '[info] Mounting REST API routes...', type: 'system' },
          { text: '[success] Server running at http://localhost:5000 🚀', type: 'success' },
          { text: '[success] Vite frontend bundling completed in 1.4s.', type: 'success' }
        ];
        break;
      case 'contact':
        response = [
          { text: 'CONTACT PROFILES:', type: 'system' },
          { text: '-----------------------------------------', type: 'muted' },
          { text: 'Email:     pratikravan0430@gmail.com', type: 'info' },
          { text: 'GitHub:    https://github.com/Pratikravan3030', type: 'info' },
          { text: 'LinkedIn:  linkedin.com/in/pratik-ravan-ba5a34348', type: 'info' },
          { text: '-----------------------------------------', type: 'muted' }
        ];
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        response = [
          { text: `Command not found: "${cmd}". Type "help" for a list of commands.`, type: 'error' }
        ];
    }

    setTerminalHistory((prev) => [
      ...prev,
      { text: `guest@pratikravan.dev:~$ ${cmd}`, type: 'input' },
      ...response
    ]);
    setTerminalInput('');
  };

  const handleTerminalFormSubmit = (e) => {
    e.preventDefault();
    handleCommandSubmit(terminalInput);
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center relative overflow-hidden bg-grid-pattern bg-blend-normal"
    >
      {/* Glow highlight effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Area */}
        <div className="lg:col-span-7 text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/5 text-brand-accent text-xs font-mono tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open to Summer & Fall 2026 Internships</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
            Hi, I'm <span className="text-brand-accent glow-text">Pratik Ravan</span>
          </h1>

          <h2 className="text-xl sm:text-3xl font-mono font-medium text-gray-300">
            Full Stack Developer <span className="text-brand-accent">|</span> CS Student
          </h2>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed">
            I build scalable backend systems and practical tools — from event-driven architectures to AI-powered developer utilities. I like figuring out how things scale, break, and heal.
          </p>

          {/* Call to Actions & Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a 
              href="#projects"
              onClick={handleScrollToProjects}
              className="px-6 py-3 rounded bg-brand-accent hover:bg-brand-accent-dim text-brand-bg font-mono font-bold transition-all duration-300 hover:shadow-lg hover:shadow-brand-accent/20 cursor-pointer"
            >
              View Projects
            </a>
            
            <div className="flex space-x-3 items-center ml-2">
              <a 
                href="https://github.com/Pratikravan3030" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded border border-brand-border bg-brand-card hover:border-brand-accent hover:text-brand-accent transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)]"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/pratik-ravan-ba5a34348" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded border border-brand-border bg-brand-card hover:border-brand-accent hover:text-brand-accent transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)]"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:pratikravan0430@gmail.com" 
                className="p-3 rounded border border-brand-border bg-brand-card hover:border-brand-accent hover:text-brand-accent transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)]"
                title="Email Me"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Terminal Area */}
        <div className="lg:col-span-5 w-full">
          <div 
            onClick={focusInput}
            className="w-full bg-brand-card border border-brand-border rounded-lg overflow-hidden shadow-2xl terminal-overlay flex flex-col h-96 glow-border cursor-text"
          >
            {/* Terminal Window Header */}
            <div className="bg-brand-bg/90 border-b border-brand-border/80 px-4 py-3 flex items-center justify-between">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono">
                <TermIcon className="w-3.5 h-3.5 text-brand-accent" />
                <span>guest@pratikravan.dev: ~</span>
              </div>
              <div className="w-10"></div>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs sm:text-sm text-left space-y-2 select-text">
              {terminalHistory.map((item, idx) => (
                <div 
                  key={idx} 
                  className={
                    item.type === 'error' ? 'text-red-400' :
                    item.type === 'success' ? 'text-[#00ffd5]' :
                    item.type === 'info' ? 'text-cyan-200' :
                    item.type === 'muted' ? 'text-gray-500' :
                    item.type === 'input' ? 'text-brand-accent font-semibold' : 'text-gray-300'
                  }
                >
                  {item.text}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Quick Command Suggestions (Helpful for mobile) */}
            <div className="px-4 py-2 border-t border-brand-border/40 bg-brand-bg/50 flex flex-wrap gap-1.5 justify-start">
              <span className="text-[10px] text-gray-500 font-mono self-center mr-1">Suggestions:</span>
              <button 
                onClick={(e) => { e.stopPropagation(); handleCommandSubmit('cat bio.md'); }}
                className="px-2 py-0.5 rounded border border-brand-border bg-brand-card hover:border-brand-accent text-gray-400 hover:text-brand-accent font-mono text-[10px] transition-colors"
              >
                cat bio.md
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); handleCommandSubmit('skills'); }}
                className="px-2 py-0.5 rounded border border-brand-border bg-brand-card hover:border-brand-accent text-gray-400 hover:text-brand-accent font-mono text-[10px] transition-colors"
              >
                skills
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); handleCommandSubmit('npm run dev'); }}
                className="px-2 py-0.5 rounded border border-brand-border bg-brand-card hover:border-brand-accent text-gray-400 hover:text-brand-accent font-mono text-[10px] transition-colors"
              >
                npm run dev
              </button>
            </div>

            {/* Terminal Input Form */}
            <form 
              onSubmit={handleTerminalFormSubmit}
              className="bg-brand-bg/90 border-t border-brand-border/80 px-4 py-3 flex items-center"
            >
              <span className="font-mono text-brand-accent text-xs sm:text-sm mr-2 select-none">guest@pratikravan.dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm border-none outline-none focus:ring-0 p-0"
                placeholder="Type a command..."
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
              />
            </form>
          </div>
        </div>

      </div>

      {/* Smooth Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 font-mono text-xs animate-bounce z-10">
        <a 
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            const element = document.getElementById('about');
            if (element) {
              window.scrollTo({
                top: element.offsetTop - 80,
                behavior: 'smooth'
              });
            }
          }}
          className="flex flex-col items-center gap-1 hover:text-brand-accent transition-colors"
        >
          <span>Scroll down</span>
          <ArrowDown className="w-4 h-4 text-brand-accent" />
        </a>
      </div>
    </section>
  );
}
