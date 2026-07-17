import React, { useState } from 'react';
import { ExternalLink, Layers, Terminal, Copy, Check, ChevronRight } from 'lucide-react';

export default function Projects() {
  // State for Dynamic Prompt Generator
  const [taskType, setTaskType] = useState('Code Generation');
  const [tone, setTone] = useState('Technical');
  const [topic, setTopic] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePrompt = (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      setGeneratedPrompt('Please enter a topic to generate a prompt.');
      return;
    }

    // Generate CLEAR Prompt based on parameters
    const clearPrompt = `### Prompt Structure (CLEAR Framework)

1. CONCISE CONTEXT (Objective)
You are an expert AI system specializing in ${taskType.toLowerCase()}. Your task is to address the topic: "${topic}". Maintain a ${tone.toLowerCase()} tone throughout the execution.

2. LOGICAL PROCESS (Steps to follow)
Provide your output by following these exact logical phases:
- Phase A: Analyze the fundamental requirements of "${topic}".
- Phase B: Outline the core structure or methodology.
- Phase C: Detail the implementation, providing clear explanations.
- Phase D: Summarize key takeaways or highlight critical assumptions.

3. EXPLICIT OUTPUT (Constraints & Formatting)
- Formatting: Use Markdown for headers, lists, and tables where applicable.
- Style: Ensure the response is written in a ${tone.toLowerCase()} manner.
- Detail level: Keep paragraphs dense with information but easily readable.
- Code (if applicable): Use clean, syntax-highlighted blocks with meaningful comments.

4. ADAPTIVE INSTRUCTIONS (Edge cases)
- If the topic contains ambiguity, clearly call out your assumptions before proceeding.
- If multiple approaches exist, focus on the most standard/efficient one, and briefly mention alternatives.

5. REFLECTIVE REVIEW (Double-check)
Before completing your output, verify that all requirements for "${topic}" are fulfilled, check for logical consistency, and self-assess whether the explanation meets high-quality standard guidelines.`;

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
    <section 
      id="projects" 
      className="py-24 border-t border-brand-border/40 relative reveal bg-blend-normal"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-left mb-12">
          <div className="font-mono text-xs text-brand-accent mb-2 flex items-center gap-1.5">
            <span className="text-brand-accent">&gt;</span> 03. PROJECTS.log
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono uppercase tracking-tight">
            Featured <span className="text-brand-accent">Projects</span>
          </h2>
          <div className="h-0.5 w-16 bg-brand-accent mt-3"></div>
        </div>

        {/* Project Cards (Stacked/Grouped logically) */}
        <div className="space-y-16">
          
          {/* PROJECT 1: E-Commerce Microservices */}
          <div className="p-6 sm:p-8 rounded-lg border border-brand-border bg-brand-card hover:border-brand-accent/30 transition-all duration-300 flex flex-col text-left space-y-6">
            
            {/* Card Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="font-mono text-xs text-brand-accent flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>System Design Case Study</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">
                  E-Commerce Microservices Architecture
                </h3>
              </div>
              <a 
                href="https://github.com/Pratikravan3030" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-brand-border bg-brand-bg hover:border-brand-accent hover:text-brand-accent font-mono text-xs flex items-center gap-1.5 transition-colors"
              >
                <span>View Architecture Docs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-400 font-sans leading-relaxed">
              Designed a microservices-based e-commerce platform architecture with event-driven design (Kafka-based event sourcing), CQRS and Saga patterns, polyglot persistence (PostgreSQL, MongoDB, Redis), JWT/mTLS security, PCI-DSS compliance considerations, and Kubernetes-based deployment.
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {["Microservices", "Kafka", "Kubernetes", "MongoDB", "PostgreSQL", "Redis", "Security"].map((tag, idx) => (
                <span key={idx} className="font-mono text-xs px-2.5 py-1 rounded bg-brand-bg text-brand-accent border border-brand-accent/20">
                  {tag}
                </span>
              ))}
            </div>

            {/* Responsive Flowchart Diagram (Inline SVG with animations) */}
            <div className="w-full overflow-x-auto py-2">
              <div className="min-w-[700px] select-none">
                <svg viewBox="0 0 800 220" className="w-full h-auto border border-brand-border bg-brand-bg/60 rounded p-4 font-mono">
                  <style>
                    {`
                      .flow-arrow {
                        stroke: #1e2d4d;
                        stroke-dasharray: 6;
                        animation: flow 30s linear infinite;
                      }
                      .flow-arrow-active {
                        stroke: #00f3ff;
                        stroke-dasharray: 6;
                        animation: flow 10s linear infinite;
                      }
                      @keyframes flow {
                        to {
                          stroke-dashoffset: -100;
                        }
                      }
                    `}
                  </style>

                  {/* Nodes Group */}
                  <g id="architecture-nodes">
                    {/* Client */}
                    <rect x="20" y="85" width="90" height="50" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="65" y="115" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">Client</text>
                    <text x="65" y="127" fill="#64748b" fontSize="8" textAnchor="middle">Web/Mobile</text>

                    {/* API Gateway */}
                    <rect x="170" y="85" width="100" height="50" rx="4" fill="#0c111e" stroke="#00f3ff" strokeWidth="1.5" strokeOpacity="0.8" />
                    <text x="220" y="110" fill="#00f3ff" fontSize="11" fontWeight="bold" textAnchor="middle">API Gateway</text>
                    <text x="220" y="122" fill="#64748b" fontSize="8" textAnchor="middle">Reverse Proxy / Auth</text>

                    {/* Services container */}
                    <rect x="330" y="20" width="160" height="180" rx="6" fill="#0c111e" fillOpacity="0.4" stroke="#1e2d4d" strokeWidth="1" strokeDasharray="3" />
                    <text x="410" y="38" fill="#64748b" fontSize="9" fontWeight="bold" textAnchor="middle">MICROSERVICES LAYER</text>

                    {/* Service A */}
                    <rect x="345" y="55" width="130" height="35" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="410" y="77" fill="#ffffff" fontSize="10" textAnchor="middle">Order Service</text>

                    {/* Service B */}
                    <rect x="345" y="105" width="130" height="35" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="410" y="127" fill="#ffffff" fontSize="10" textAnchor="middle">Inventory Service</text>

                    {/* Service C */}
                    <rect x="345" y="155" width="130" height="35" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="410" y="177" fill="#ffffff" fontSize="10" textAnchor="middle">Payment Service</text>

                    {/* Kafka broker */}
                    <rect x="540" y="60" width="80" height="100" rx="4" fill="#0c111e" stroke="#00f3ff" strokeWidth="1.5" />
                    <text x="580" y="105" fill="#00f3ff" fontSize="11" fontWeight="bold" textAnchor="middle">Apache Kafka</text>
                    <text x="580" y="120" fill="#64748b" fontSize="8" textAnchor="middle">Event Sourcing</text>
                    <text x="580" y="132" fill="#64748b" fontSize="8" textAnchor="middle">CQRS / Saga</text>

                    {/* Databases Group */}
                    <rect x="670" y="20" width="110" height="180" rx="6" fill="#0c111e" fillOpacity="0.4" stroke="#1e2d4d" strokeWidth="1" strokeDasharray="3" />
                    <text x="725" y="38" fill="#64748b" fontSize="9" fontWeight="bold" textAnchor="middle">DATABASES</text>

                    {/* DB A */}
                    <rect x="680" y="55" width="90" height="35" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="725" y="77" fill="#e2e8f0" fontSize="10" textAnchor="middle">PostgreSQL</text>

                    {/* DB B */}
                    <rect x="680" y="105" width="90" height="35" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="725" y="127" fill="#e2e8f0" fontSize="10" textAnchor="middle">MongoDB</text>

                    {/* DB C */}
                    <rect x="680" y="155" width="90" height="35" rx="4" fill="#0c111e" stroke="#1e2d4d" strokeWidth="1.5" />
                    <text x="725" y="177" fill="#e2e8f0" fontSize="10" textAnchor="middle">Redis (Cache)</text>
                  </g>

                  {/* Connectors / Arrows */}
                  <g id="connectors">
                    {/* Client -> Gateway */}
                    <path d="M 110 110 L 170 110" fill="none" strokeWidth="1.5" className="flow-arrow-active" markerEnd="url(#arrow-cyan)" />
                    
                    {/* Gateway -> Services */}
                    <path d="M 270 110 L 330 110" fill="none" strokeWidth="1.5" className="flow-arrow-active" markerEnd="url(#arrow-cyan)" />
                    
                    {/* Services -> Kafka */}
                    <path d="M 490 110 L 540 110" fill="none" strokeWidth="1.5" className="flow-arrow-active" markerEnd="url(#arrow-cyan)" />
                    
                    {/* Kafka -> DBs */}
                    <path d="M 620 110 L 670 110" fill="none" strokeWidth="1.5" className="flow-arrow-active" markerEnd="url(#arrow-cyan)" />
                  </g>

                  {/* Definitions for Markers */}
                  <defs>
                    <marker id="arrow-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L6,3 Z" fill="#00f3ff" />
                    </marker>
                    <marker id="arrow-navy" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L6,3 Z" fill="#1e2d4d" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>

          </div>

          {/* PROJECT 2: Interactive Prompt Generator */}
          <div className="p-6 sm:p-8 rounded-lg border border-brand-border bg-brand-card hover:border-brand-accent/30 transition-all duration-300 flex flex-col text-left space-y-6">
            
            {/* Card Header */}
            <div>
              <div className="font-mono text-xs text-brand-accent flex items-center gap-1 mb-1">
                <Terminal className="w-3.5 h-3.5" />
                <span>Interactive Web Tool</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">
                Dynamic Prompt Generator
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-400 font-sans leading-relaxed">
              An embedded, fully functional React utility that constructs optimized structured prompts based on the CLEAR Prompt Engineering framework. Customize the task type, tone, and topic, and immediately generate production-ready instructions for LLMs.
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {["React", "JavaScript", "Prompt Engineering", "CLEAR Framework"].map((tag, idx) => (
                <span key={idx} className="font-mono text-xs px-2.5 py-1 rounded bg-brand-bg text-brand-accent border border-brand-accent/20">
                  {tag}
                </span>
              ))}
            </div>

            {/* Interactive Demo Component */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 border border-brand-border/60 bg-brand-bg/50 rounded-lg">
              
              {/* Form Input Area */}
              <form onSubmit={generatePrompt} className="lg:col-span-5 space-y-4 font-mono text-xs">
                
                <div>
                  <label className="block text-gray-400 mb-1.5 font-semibold">Task Type:</label>
                  <select 
                    value={taskType}
                    onChange={(e) => setTaskType(e.target.value)}
                    className="w-full p-2.5 rounded border border-brand-border bg-brand-card text-white focus:outline-none focus:border-brand-accent text-xs"
                  >
                    <option value="Summarization">Summarization</option>
                    <option value="Code Generation">Code Generation</option>
                    <option value="Creative Writing">Creative Writing</option>
                    <option value="Data Analysis">Data Analysis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-1.5 font-semibold">Tone / Style:</label>
                  <select 
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full p-2.5 rounded border border-brand-border bg-brand-card text-white focus:outline-none focus:border-brand-accent text-xs"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Formal">Formal</option>
                    <option value="Casual">Casual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-1.5 font-semibold">Topic / Core Request:</label>
                  <input 
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Node.js caching middleware"
                    className="w-full p-2.5 rounded border border-brand-border bg-brand-card text-white focus:outline-none focus:border-brand-accent text-xs"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 px-4 rounded bg-brand-accent hover:bg-brand-accent-dim text-brand-bg font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Generate Prompt
                </button>
              </form>

              {/* Generator Output Area */}
              <div className="lg:col-span-7 flex flex-col h-[270px] bg-brand-card border border-brand-border rounded overflow-hidden">
                {/* Output Header */}
                <div className="px-4 py-2 border-b border-brand-border bg-brand-bg/85 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gray-500">CLEAR_PROMPT.txt</span>
                  {generatedPrompt && (
                    <button 
                      onClick={copyToClipboard}
                      className="text-gray-400 hover:text-brand-accent flex items-center gap-1 text-[10px] font-mono transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-400" />
                          <span className="text-green-400 font-semibold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Prompt</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Output Body */}
                <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] text-left text-gray-300 whitespace-pre-wrap select-text">
                  {generatedPrompt ? (
                    generatedPrompt
                  ) : (
                    <span className="text-gray-600 italic">Configure the parameters and hit "Generate Prompt" to see the output here...</span>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
