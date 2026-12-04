import React from 'react';
import { Sparkles, Image, Shield, Layers, Sliders, BookOpen } from 'lucide-react';
import logoSvg from '../assets/logo.svg';

export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'generator', label: 'PFP Studio', shortLabel: 'Studio', icon: Sparkles, badge: 'Canvas Engine' },
    { id: 'pixelator', label: 'Punk-Ify Pixelator', shortLabel: 'Pixelator', icon: Sliders, badge: '8-Bit FX' },
    { id: 'showcase', label: 'Inspiration Showcase', shortLabel: 'Showcase', icon: Image, badge: '8 Samples' },
    { id: 'docs', label: 'Trait Bible & Stack', shortLabel: 'Docs', icon: BookOpen, badge: 'v0.9 Docs' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 md:py-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between md:h-16 gap-2.5 md:gap-4">
          {/* Logo & Brand Row */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer min-w-0" onClick={() => setActiveTab('generator')}>
              <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 bg-zinc-950 border border-cyan-500 overflow-hidden flex items-center justify-center shadow-[2px_2px_0px_0px_#00f3ff]">
                <img src={logoSvg} alt="ChainCrafter Logo" className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold tracking-wider text-zinc-100 text-base sm:text-lg truncate">CHAIN<span className="text-cyan-400">CRAFTER</span></span>
                  <span className="hidden sm:inline-block bg-zinc-800 text-cyan-400 text-[10px] font-mono px-1.5 py-0.5 border border-zinc-700 uppercase tracking-widest">PFP STUDIO</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-mono hidden sm:block">Anime Bust Compositor & 8-Bit Pixelator</p>
              </div>
            </div>

            {/* Mobile Status Pill */}
            <div className="flex md:hidden items-center space-x-1.5 bg-zinc-900 border border-zinc-800 px-2 py-1 text-[10px] text-zinc-300 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-mono">v2 Ready</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="grid grid-cols-4 gap-1.5 w-full md:w-auto md:flex md:items-center md:gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center justify-center md:justify-start gap-1.5 px-2 py-1.5 md:px-3 md:py-2 text-[11px] sm:text-xs font-mono font-medium transition-all cursor-pointer min-w-0 ${
                    isActive
                      ? 'bg-zinc-900 text-cyan-400 border border-cyan-500 shadow-[2px_2px_0px_0px_#00f3ff]'
                      : 'bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-zinc-200 hover:bg-zinc-900 hover:border-zinc-700'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0 ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`} />
                  <span className="hidden md:inline whitespace-nowrap">{tab.label}</span>
                  <span className="md:hidden truncate">{tab.shortLabel}</span>
                  {isActive && (
                    <span className="hidden md:block absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 animate-ping" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Status Badge */}
          <div className="hidden lg:flex items-center space-x-3 text-xs text-zinc-400 flex-shrink-0">
            <div className="flex items-center space-x-1.5 bg-zinc-900 border border-zinc-800 px-2.5 py-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-mono text-zinc-300">70+ Layer Assets</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
