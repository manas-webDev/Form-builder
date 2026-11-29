import { useState } from 'react';
import { Code2, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export function TopBar({ activeTab, onChangeTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'builder', label: 'Builder' },
    { id: 'preview', label: 'Preview' },
    { id: 'export', label: 'Code Export' },
  ];

  function handleSelect(tabId) {
    onChangeTab(tabId);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#E7EDFC]/95 via-[#DCE5FA]/95 to-[#F6D8D2]/90 backdrop-blur-md border-b border-[#1C34EC]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleSelect('builder')}
          className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C34EC] rounded"
        >
          <Logo />
          <span>FormCraft</span>
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-4 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C34EC] rounded-sm ${
                  isActive ? 'text-[#18181B] font-semibold' : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1C34EC]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('export')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-[#1C34EC] hover:bg-[#162BD4] shadow-[0_6px_16px_-4px_rgba(28,52,236,0.4)] transition-colors"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Get VS Code</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center text-[#18181B] hover:bg-black/5"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-[#1C34EC]/10 bg-[#E7EDFC] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium min-h-[44px] flex items-center justify-between ${
                  isActive ? 'bg-white text-[#18181B] font-semibold' : 'text-[#52525B] hover:bg-white/60'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-xs text-[#1C34EC]">Active</span>}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
