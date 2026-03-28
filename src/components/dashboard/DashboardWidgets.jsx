import React from 'react';
import { Clock, RefreshCw, AlertTriangle, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Card, Badge, Button } from '../shared/BaseUI';

/**
 * ActivityLog Widget
 * 
 * Displays the 5 most recent system synchronization events.
 */
const ActivityLog = ({ logs = [] }) => {
  return (
    <Card className="flex flex-col h-full bg-surface/30 backdrop-blur-md">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
        <div className="flex items-center gap-2">
           <Activity size={18} className="text-primary" />
           <h3 className="text-lg font-black tracking-tight text-white uppercase italic">System Logs</h3>
        </div>
        <button className="text-[10px] font-black uppercase text-text-muted hover:text-white transition-colors">
           View Node Cluster
        </button>
      </div>

      <div className="space-y-6 flex-1 pr-1 overflow-y-auto">
        {logs.map((log, idx) => (
          <div key={log.id} className="flex gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
            <div className={cn(
               "w-1 h-10 rounded-full shrink-0 transition-opacity",
               log.status === 'success' ? 'bg-success' : 'bg-warning',
               "opacity-40 group-hover:opacity-100"
            )} />
            <div className="flex flex-col min-w-0">
               <p className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate">
                  {log.message}
               </p>
               <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-text-muted">{log.time}</span>
                  <span className="w-1 h-1 rounded-full bg-border-subtle" />
                  <span className="text-[10px] font-bold text-text-muted/60">{log.location}</span>
               </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-4 border-t border-white/5">
         <Button variant="ghost" size="sm" className="w-full justify-between group">
            Audit Full Cycle
            <RefreshCw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
         </Button>
      </div>
    </Card>
  );
};

/**
 * StockHealth Widget
 * 
 * High-level visualization of stock health metrics across nodes.
 */
const StockHealth = ({ summary = {} }) => {
  return (
    <Card className="flex flex-col gap-6 bg-surface/40 hover:border-primary/20 transition-all">
       <div className="flex flex-col gap-1">
          <h3 className="text-xl font-black text-white uppercase tracking-tight italic">Node Health</h3>
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-text-muted">Global Sync Integrity Score</p>
       </div>

       <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-background/50 border border-white/5 flex flex-col gap-2 relative overflow-hidden group">
             <div className="absolute right-0 top-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <ArrowUpRight size={40} className="text-success" />
             </div>
             <span className="text-[10px] font-black uppercase text-text-muted">Peak Sync</span>
             <span className="text-2xl font-black text-white">99.8%</span>
             <Badge variant="success" className="w-fit">Optimal</Badge>
          </div>
          
          <div className="p-4 rounded-2xl bg-background/50 border border-white/5 flex flex-col gap-2 relative overflow-hidden group">
             <div className="absolute right-0 top-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <AlertTriangle size={40} className="text-danger" />
             </div>
             <span className="text-[10px] font-black uppercase text-text-muted">High Drift</span>
             <span className="text-2xl font-black text-white">12 SKUs</span>
             <Badge variant="danger" className="w-fit">Syncing...</Badge>
          </div>
       </div>

       <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-3 mb-2">
             <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                <RefreshCw size={14} className="animate-spin" />
             </div>
             <span className="text-xs font-black text-white uppercase tracking-widest italic">Live Protocol</span>
          </div>
          <p className="text-[10px] text-text-muted leading-relaxed font-bold">
             Site rebalancing is currently <span className="text-primary">82% complete</span> across Southern California nodes.
          </p>
          <div className="mt-3 h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
             <div className="h-full bg-primary w-[82%] rounded-full shadow-[0_0_10px_rgba(var(--color-primary),0.5)]" />
          </div>
       </div>
    </Card>
  );
};

/**
 * QuickActions Widget
 * 
 * Reusable layout for primary dashboard interactions.
 */
const QuickActions = ({ actions = [] }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
       {actions.map((action, idx) => (
          <Button
            key={idx}
            variant={action.variant || 'secondary'}
            onClick={action.onClick}
            className="flex-col gap-3 py-6 rounded-2xl border-white/5 active:scale-95 transition-all group overflow-hidden relative"
          >
             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
             <div className="relative z-10 p-2 bg-white/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {action.icon && <action.icon size={20} />}
             </div>
             <div className="relative z-10 flex flex-col items-center">
                <span className="text-[10px] font-black uppercase tracking-widest">{action.title}</span>
                <span className="text-[8px] font-bold text-text-muted mt-0.5 group-hover:text-white/60">{action.subtitle}</span>
             </div>
          </Button>
       ))}
    </div>
  );
};

/**
 * DashboardGrid
 * 
 * Master layout container for high-density components.
 */
const DashboardGrid = ({ children, className }) => (
  <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 gap-8", className)}>
    {children}
  </div>
);

export { ActivityLog, StockHealth, QuickActions, DashboardGrid };
