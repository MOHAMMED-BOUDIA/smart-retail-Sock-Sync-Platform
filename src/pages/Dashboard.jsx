import React, { useState } from 'react';
import { RefreshCw, Download, Package, Calendar, Bell, BarChart3, Clock } from 'lucide-react';
import { useToast } from '../components/shared/ToastContext';
import StatCard from '../components/dashboard/StatCard';
import { INVENTORY_SUMMARY, RECENT_LOGS } from '../api/mockData';

const Dashboard = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const { addToast } = useToast();

  const handleSync = () => {
    setIsSyncing(true);
    addToast('Global Sync Procedure Started...', 'primary');
    
    setTimeout(() => {
      setIsSyncing(false);
      addToast('System Inventory Synchronized Successfully', 'success');
    }, 2000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <header className="mb-8 border-b border-border-subtle pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Executive Dashboard</h1>
          <p className="text-text-muted font-medium mt-1">Monitoring stock synchronization across 12 retail locations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSync}
            disabled={isSyncing}
            className={`bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center gap-2 ${isSyncing ? 'opacity-70 cursor-wait' : ''}`}
          >
            <RefreshCw size={16} className={isSyncing ? 'animate-spin' : ''} />
            {isSyncing ? 'Syncing System...' : 'Force Global Sync'}
          </button>
          <button className="bg-surface border border-border-subtle hover:border-text-muted px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
            <Download size={16} />
            Export Audit
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard 
          title="Total Stock Value" 
          value={INVENTORY_SUMMARY.totalStockValue} 
          trend="+12.5%" 
          icon={Package} 
          statusColor="success" 
        />
        <StatCard 
          title="Active Reservations" 
          value={INVENTORY_SUMMARY.activeReservations} 
          subValue="across 4 sites" 
          trend="+18" 
          icon={Calendar} 
          statusColor="primary" 
        />
        <StatCard 
          title="Sync Health" 
          value={INVENTORY_SUMMARY.syncHealth} 
          subValue="vs. POS" 
          trend="-0.2%" 
          icon={BarChart3} 
          statusColor="warning" 
        />
        <StatCard 
          title="Risk Items" 
          value={INVENTORY_SUMMARY.riskItems} 
          subValue="Low stock alert" 
          trend="+5" 
          icon={Bell} 
          statusColor="danger" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Activity Feed Section */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-primary" />
                <h3 className="font-bold text-lg text-white">System Sync Log</h3>
              </div>
              <button className="text-xs text-primary font-bold hover:underline">View All</button>
            </div>
            
            <div className="space-y-6">
              {RECENT_LOGS.map((log) => (
                <div key={log.id} className="flex gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                  <div className={`w-1 h-10 rounded-full shrink-0 ${
                    log.status === 'success' ? 'bg-success/50 group-hover:bg-success' : 'bg-warning/50 group-hover:bg-warning'
                  } transition-colors`} />
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">{log.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-text-muted">{log.time}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface border border-border-subtle text-text-muted">{log.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="font-bold text-primary mb-2">Sync Intelligence</h4>
              <p className="text-sm text-text-muted leading-relaxed">System predicted stock variance in <span className="text-white font-bold">Downtown Store</span>. Auto-rebalancing recommended.</p>
              <button className="mt-4 text-xs font-bold bg-primary text-white px-4 py-2 rounded-lg shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">Review Recommendation</button>
            </div>
            <BarChart3 size={80} className="absolute -bottom-4 -right-4 text-primary/5 group-hover:text-primary/10 transition-colors rotate-12" />
          </div>
        </div>

        {/* Placeholder for future Chart components */}
        <div className="lg:col-span-8 glass-card p-6 flex flex-col items-center justify-center border-dashed border-2 border-border-subtle group hover:border-text-muted/40 transition-colors">
          <div className="text-center">
            <div className="relative mb-4">
               <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
               <BarChart3 size={48} className="relative mx-auto text-text-muted opacity-40 group-hover:opacity-70 group-hover:text-primary transition-all duration-500" />
            </div>
            <p className="text-text-muted font-bold text-lg mb-1">Global Stock Movement Chart</p>
            <p className="text-sm text-text-muted/60">Advanced analytics powered by SockSync AI</p>
            <div className="mt-6 flex gap-2 justify-center">
               <div className="w-2 h-2 rounded-full bg-primary/40" />
               <div className="w-2 h-2 rounded-full bg-primary/20" />
               <div className="w-2 h-2 rounded-full bg-primary/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;