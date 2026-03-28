import React, { useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Zap, 
  ShoppingBag,
  Clock,
  ChevronRight,
  Globe,
  MousePointer2,
  Box
} from 'lucide-react';
import { Card, Badge, Button, SectionHeader } from '../components/shared/BaseUI';
import StatCard from '../components/dashboard/StatCard';
import { ACTIVITY_LOG } from '../api/mockData';

const Analytics = () => {
  // Analytical Mock Data
  const metrics = [
    { title: "Net Inventory Value", value: "$4.8M", trend: "+2.4%", icon: ShoppingBag, status: "success" },
    { title: "Active Reservations", value: "1,280", trend: "+8.1%", icon: Clock, status: "primary" },
    { title: "Node Sync Latency", value: "48ms", trend: "-12%", icon: Zap, status: "success" },
    { title: "Stock Turn Rate", value: "4.2x", trend: "+0.5%", icon: TrendingUp, status: "warning" },
  ];

  const topCategories = [
    { name: 'Ultra-Compression', volume: 85, growth: 12, color: 'bg-primary' },
    { name: 'Thermal Elite', volume: 64, growth: 8, color: 'bg-emerald-500' },
    { name: 'Performance Crew', volume: 45, growth: -3, color: 'bg-amber-500' },
    { name: 'Recovery Series', volume: 32, growth: 15, color: 'bg-indigo-500' },
  ];

  const performanceNodes = [
    { name: 'London-Heathrow-01', health: 98, load: 45 },
    { name: 'Berlin-Mitte-04', health: 100, load: 22 },
    { name: 'NY-Brooklyn-12', health: 92, load: 78 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white uppercase italic flex items-center gap-3">
            <BarChart3 className="text-primary" size={28} />
            Supply Intelligence
          </h1>
          <p className="text-sm font-medium text-text-muted mt-1">
            Analyzing aggregate data across <span className="text-white font-bold">42 network endpoints</span>.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-surface/50 p-1.5 rounded-xl border border-border-subtle">
          {['24H', '7D', '30D', '90D'].map((range) => (
            <button 
              key={range} 
              className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${range === '7D' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:text-white'}`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <StatCard key={i} {...m} />
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Stock Velocity Chart */}
        <Card className="lg:col-span-2 overflow-hidden flex flex-col">
          <SectionHeader 
            title="Stock Flow Velocity" 
            description="Comparison of reservation creation vs. fulfillment cycles."
          />
          
          <div className="flex-1 min-h-[300px] mt-8 flex items-end justify-between gap-2 px-4 relative">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between py-8 px-4 opacity-[0.03] pointer-events-none">
              {[...Array(6)].map((_, i) => <div key={i} className="w-full h-px bg-white" />)}
            </div>

            {/* Visual Bars */}
            {[45, 62, 55, 80, 42, 95, 70, 60, 35, 85, 50, 75].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group/bar">
                <div className="w-full relative flex flex-col justify-end h-[220px]">
                  {/* Fulfillment Bar */}
                  <div 
                    style={{ height: `${val}%` }} 
                    className="w-full bg-gradient-to-t from-primary/30 to-primary rounded-t-md transition-all duration-700 group-hover/bar:brightness-125 group-hover/bar:shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)]"
                  />
                  {/* Reservation Line (Simulated Overlay) */}
                  <div 
                    style={{ bottom: `${val - 10}%` }}
                    className="absolute left-0 right-0 h-0.5 bg-white/40 border-t border-dashed border-white/20"
                  />
                </div>
                <span className="text-[9px] font-black text-text-muted uppercase tracking-widest">W{i + 1}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-6 px-4 py-3 border-t border-border-subtle/30 bg-surface/20">
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-primary" />
                <span className="text-[10px] font-bold text-white uppercase italic">Fulfillment rate</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm border border-dashed border-white/40" />
                <span className="text-[10px] font-bold text-text-muted uppercase italic">Reservation inflow</span>
             </div>
          </div>
        </Card>

        {/* Global Distribution */}
        <Card className="flex flex-col">
          <SectionHeader title="Category Analysis" description="Market share by SKU collection." />
          
          <div className="mt-8 flex-1 space-y-6">
            {topCategories.map((cat) => (
              <div key={cat.name} className="space-y-2 group">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white uppercase tracking-tight">{cat.name}</span>
                    <span className="text-[10px] text-text-muted font-medium italic">Vol: {cat.volume}k units</span>
                  </div>
                  <Badge variant={cat.growth > 0 ? "success" : "danger"} className="text-[9px]">
                    {cat.growth > 0 ? '+' : ''}{cat.growth}%
                  </Badge>
                </div>
                <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${cat.color} rounded-full transition-all duration-1000 group-hover:brightness-125`}
                    style={{ width: `${cat.volume}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Button variant="secondary" className="mt-8 w-full text-[10px] font-black uppercase tracking-widest py-3 hover:bg-surface-hover/50">
            Export Sector Report
            <ArrowUpRight size={14} className="ml-1" />
          </Button>
        </Card>
      </div>

      {/* Analytics Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Node Health Map (Simplified) */}
        <Card className="md:col-span-4 bg-primary/5 border-primary/10 overflow-hidden relative">
           <div className="absolute -right-12 -top-12 text-primary/10 rotate-12">
              <Globe size={180} />
           </div>
           
           <h3 className="text-sm font-black text-white uppercase italic mb-4 flex items-center gap-2">
             <Globe size={16} className="text-primary" />
             Active Edge Nodes
           </h3>
           
           <div className="space-y-4 relative z-10">
              {performanceNodes.map((node) => (
                <div key={node.name} className="flex flex-col gap-2 p-3 rounded-xl bg-background/40 border border-border-subtle/30">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase">
                    <span className="text-white">{node.name}</span>
                    <span className={node.health === 100 ? "text-emerald-400" : "text-amber-400"}>{node.health}% Health</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-surface rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${node.load}%` }} />
                    </div>
                    <span className="text-[9px] text-text-muted min-w-[30px]">{node.load}% Load</span>
                  </div>
                </div>
              ))}
           </div>
           
           <Button variant="primary" size="sm" className="mt-6 w-full text-[10px] font-black uppercase shadow-lg shadow-primary/20">
             Network Topology
           </Button>
        </Card>

        {/* Actionable Intelligence */}
        <Card className="md:col-span-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black text-white uppercase italic flex items-center gap-2">
              <Zap size={16} className="text-primary fill-primary/20" />
              Sync Optimization Logs
            </h3>
            <Badge variant="neutral" className="text-[9px] uppercase tracking-tighter">Real-time analysis active</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-dashed border-border-subtle/40 hover:border-primary/30 transition-colors group cursor-pointer">
               <div className="p-2 bg-surface rounded-lg w-fit text-text-muted mb-3 group-hover:text-primary transition-colors">
                  <MousePointer2 size={18} />
               </div>
               <h4 className="text-xs font-black text-white uppercase mb-1">Conversion Prediction</h4>
               <p className="text-[11px] text-text-muted leading-relaxed">System predicts <span className="text-emerald-400">84% fulfillment</span> for pending reservations in the EU-West region today.</p>
            </div>

            <div className="p-4 rounded-2xl border border-dashed border-border-subtle/40 hover:border-warning/30 transition-colors group cursor-pointer">
               <div className="p-2 bg-surface rounded-lg w-fit text-text-muted mb-3 group-hover:text-warning transition-colors">
                  <Box size={18} />
               </div>
               <h4 className="text-xs font-black text-white uppercase mb-1">Safety Buffer Audit</h4>
               <p className="text-[11px] text-text-muted leading-relaxed">A <span className="text-warning">5% buffer slack</span> detected in Berlin. Adjusting safety thresholds could unlock 240 units.</p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-background/60 border border-border-subtle/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
                <span className="text-xs font-bold text-white italic">AI Sync Optimizer is online and pruning stale locks.</span>
             </div>
             <Button variant="secondary" size="sm">Tune Parameters</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
