import React from 'react';
import { Monitor, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

function Footer() {
  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", label: "Facebook", color: "hover:text-blue-600" },
    { icon: <Instagram size={20} />, href: "#", label: "Instagram", color: "hover:text-pink-600" },
    { icon: <Youtube size={20} />, href: "#", label: "Youtube", color: "hover:text-red-600" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter", color: "hover:text-sky-500" },
  ];

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo & Info */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-teal-600 p-1.5 rounded text-white">
                <Monitor size={16} />
              </div>
              <span className="font-bold text-slate-900 dark:text-white tracking-wide text-lg">SSC</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-left max-w-xs">
              Empowering Sikar with professional computer education and certified courses since 2015.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Follow Us</span>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className={`p-2.5 bg-slate-50 dark:bg-slate-900 rounded-full border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${social.color}`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
              <a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Terms of Service</a>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              © 2025 Shree Shyam Computers. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;