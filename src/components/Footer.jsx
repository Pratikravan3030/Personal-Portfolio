import React from 'react';
import { Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 border-t border-brand-border/60 bg-brand-bg/90 font-mono text-xs text-gray-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-brand-accent" aria-hidden="true" />
          <span>Pratik Ravan &copy; {currentYear}</span>
        </div>

        <div className="text-center sm:text-right text-gray-400">
          <span>Built with React, Vite &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
