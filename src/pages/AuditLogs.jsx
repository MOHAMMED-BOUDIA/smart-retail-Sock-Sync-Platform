import React, { useState, useMemo } from 'react';
import { 
  Activity, 
  Search, 
  Filter, 
  User, 
  Cpu, 
  ShieldCheck, 
  RefreshCcw, 
  ChevronRight,
  MoreVertical,
  Clock,
  ArrowRight,
  Download,
  Terminal,
  Hash,
  Database,
  Lock,
  Zap,
  HardDrive
} from 'lucide-react';
import { 
  Card, 
  Badge, 
  Button, 
  Input, 
  TableContainer, 
  TableHeader,
  EmptyState 
} from '../components/shared/BaseUI';
import { ACTIVITY_LOG } from '../api/mockData';

const AuditLogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Activity');

  // Filter Logic
  const filteredLogs = useMemo(() => {
    return ACTIVITY_LOG.filter(log => {
      const matchesSearch = log.sku?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           log.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           log.action.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === 'All Activity' || 
                           (activeFilter === 'Sync' && log.action.includes('Sync')) ||
                           (activeFilter === 'Reserved' && log.action.includes('Reserved'));
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, activeFilter]);

  const tableColumns = [
    { title: 'Identity', className: 'text-left' },
    { title: 'Type', className: 'text-center' },
    { title: 'Action Details', className: 'w-[40%]' },
    { title: 'Reference SKU', className: 'text-center' },
    { title: 'Operational Timing', className: 'text-right' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white uppercase italic flex items-center gap-3">
            <ShieldCheck className="text-primary" size={28} />
            Global Audit Logs
          </h1>
          <p className="text-sm font-medium text-text-muted mt-1">
            Immutably tracking <span className="text-white font-bold">handshake events</span> and stock mutations.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md">
            <Download size={16} className="mr-2" />
            Export CSV
          </Button>
          <Button variant="primary" size="md">
            <Terminal size={16} className="mr-2" />
             Live Stream
          </Button>
        </div>
      </div>

      {/* Analytics Brief */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <Card padding="p-6" className="flex items-center gap-6 bg-surface/40 hover:bg-surface/60 transition-colors cursor-default border-border-subtle/40">
            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
               <Database size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-text-muted tracking-widest mb-1">Total Indexed Events</p>
               <h3 className="text-2xl font-black text-white italic">42,892</h3>
            </div>
         </Card>

         <Card padding="p-6" className="flex items-center gap-6 bg-surface/40 hover:bg-surface/60 transition-colors cursor-default border-border-subtle/40">
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500">
               <ShieldCheck size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-text-muted tracking-widest mb-1">System Reliability</p>
               <h3 className="text-2xl font-black text-white italic">99.98%</h3>
            </div>
         </Card>

         <Card padding="p-6" className="flex items-center gap-6 bg-surface/40 hover:bg-surface/60 transition-colors cursor-default border-border-subtle/40">
            <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500">
               <RefreshCcw size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-text-muted tracking-widest mb-1">Drift Neutralized</p>
               <h3 className="text-2xl font-black text-white italic">148</h3>
            </div>
         </Card>
      </div>

      {/* Persistence Bar */}
      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
         <div className="flex items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
               <HardDrive size={20} />
            </div>
            <div>
               <p className="text-xs font-bold text-white uppercase italic">Retention Protocol: 365 Days</p>
               <p className="text-[10px] font-medium text-primary/70">All events are cryptographically hashed and signed by node authority.</p>
            </div>
         </div>
         <Badge variant="success" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-3 py-1">
            <Hash size={10} className="mr-1.5" />
            Integrity Verified
         </Badge>
      </div>

      {/* Toolbar */}
      <Card padding="p-4" className="flex flex-wrap items-center gap-4 bg-surface/20 border-border-subtle/30">
        <div className="flex-1 min-w-[300px]">
           <Input 
             placeholder="Search log history by SKU, action or event ID..." 
             icon={Search} 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
        <div className="flex items-center gap-2 bg-background/50 p-1 rounded-xl border border-border-subtle">
           {['All Activity', 'Sync', 'Reserved'].map((filter) => (
             <button 
               key={filter} 
               onClick={() => setActiveFilter(filter)}
               className={`px-4 py-2 text-[10px] border border-transparent font-black rounded-lg transition-all ${activeFilter === filter ? 'bg-surface text-white border-border-subtle/50' : 'text-text-muted hover:text-white'}`}
             >
               {filter}
             </button>
           ))}
        </div>
        <Button variant="secondary" size="md" className="p-2.5">
           <Filter size={18} />
        </Button>
      </Card>

      {/* Audit Table */}
      <TableContainer>
        <TableHeader columns={tableColumns} />
        <tbody className="divide-y divide-border-subtle/30">
          {filteredLogs.length > 0 ? filteredLogs.map((log) => (
            <tr key={log.id} className="hover:bg-surface-hover/20 transition-colors group">
              <td className="px-6 py-4">
                 <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-background rounded-lg text-text-muted group-hover:text-primary transition-colors border border-border-subtle/30">
                       {log.action.includes('Sync') ? <Cpu size={14} /> : <User size={14} />}
                    </div>
                    <div className="flex flex-col">
                       <p className="text-xs font-bold text-white">
                          {log.action.includes('Sync') ? 'SYSTEM_NODE' : 'STAFF_ID_042'}
                       </p>
                       <span className="text-[9px] font-black uppercase text-text-muted tracking-widest">{log.id}</span>
                    </div>
                 </div>
              </td>
              <td className="px-6 py-4 text-center">
                 <Badge variant={log.action.includes('Sync') ? 'primary' : 'neutral'} className="text-[9px]">
                    {log.action.includes('Sync') ? 'Automated' : 'Manual'}
                 </Badge>
              </td>
              <td className="px-6 py-4">
                 <div className="flex flex-col gap-1">
                    <p className="text-xs font-bold text-white tracking-tight leading-relaxed">
                       {log.action}
                    </p>
                    <div className="flex items-center gap-2">
                       <span className="text-[9px] font-black text-emerald-400 uppercase tracking-tighter">Event_Signed</span>
                       <div className="w-1 h-1 rounded-full bg-text-muted opacity-30" />
                       <span className="text-[9px] font-medium text-text-muted italic">Pos: US-EAST-04</span>
                    </div>
                 </div>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-xs font-mono font-bold text-primary group-hover:text-white transition-colors">
                   {log.sku}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                 <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                       <Clock size={12} className="text-primary" />
                       {log.time} ago
                    </div>
                 </div>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan={5}>
                <EmptyState 
                  icon={Activity} 
                  title="No Matching Events" 
                  message="Your audit history is clear for the current filter criteria."
                />
              </td>
            </tr>
          )}
        </tbody>
      </TableContainer>

      {/* Footer Info */}
      <div className="flex items-center justify-between py-6 px-1 border-t border-border-subtle/20">
         <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">Showing {filteredLogs.length} of 1,240 results</p>
         <div className="flex items-center gap-2">
            {[1, 2, 3, '...', 12].map((p, i) => (
              <button key={i} className={`w-8 h-8 flex items-center justify-center rounded-lg text-[10px] font-black border border-border-subtle hover:bg-surface transition-colors ${p === 1 ? 'bg-primary border-primary text-white shadow-lg' : 'text-text-muted'}`}>
                {p}
              </button>
            ))}
         </div>
      </div>
    </div>
  );
};

export default AuditLogs;
