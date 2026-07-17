import React from 'react';
import { Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 border-t border-brand-border/40 bg-brand-bg/80 font-mono text-xs text-gray-500 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-brand-accent/55" />
          <span>pratikravan.dev &copy; {currentYear}</span>
        </div>

        {/* Info */}
        <div className="text-center sm:text-right">
          <span>Built with React + Tailwind CSS (v4)</span>
        </div>

      </div>
    </footer>
  );
}
