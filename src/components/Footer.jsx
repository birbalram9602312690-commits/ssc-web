import React from 'react';
import { Monitor } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-teal-600 p-1.5 rounded text-white">
              <Monitor size={16} />
            </div>
            <span className="font-bold text-slate-900 dark:text-white tracking-wide">SSC</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">© 2025 Shree Shyam Computers. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Terms</a>
          </div>
      </div>
    </footer>
  );
}

export default Footer;
