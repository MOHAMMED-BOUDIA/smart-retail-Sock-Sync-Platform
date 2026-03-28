import React from 'react';
import { Search, Bell, Menu, Activity } from 'lucide-react';

const TopHeader = ({ onMenuOpen }) => {
  return (
    <header className="h-16 border-b border-border-subtle bg-surface/50 backdrop-blur-sm flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuOpen}
          className="lg:hidden p-2 text-text-muted hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-4 text-text-muted transition-all hover:text-white group bg-surface border border-border-subtle rounded-lg px-3 py-1.5 w-64 lg:w-80 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20">
          <Search size={16} />
          <input 
            type="text"
            placeholder="Search inventory, SKUs..."
            className="bg-transparent border-none outline-none text-sm font-medium w-full placeholder:text-text-muted/60"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 lg:gap-6">
        <button className="relative p-2 text-text-muted hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full ring-2 ring-background ring-offset-background"></span>
        </button>
        
        <div className="hidden sm:flex items-center gap-3">
          <div className="text-right flex flex-col">
            <span className="text-xs font-bold leading-tight text-white uppercase tracking-tighter">Sync Engine Active</span>
            <span className="text-[10px] text-success font-medium flex items-center gap-1">
               <Activity size={10} className="animate-pulse" /> SYSTEM NOMINAL
            </span>
          </div>
          <div className="w-8 h-8 rounded-lg bg-success/20 border border-success/30 flex items-center justify-center">
             <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
