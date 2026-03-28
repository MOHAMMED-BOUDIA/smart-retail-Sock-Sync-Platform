import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, Plus, ChevronRight, MoreVertical, MapPin, Package, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { INVENTORY_DATA } from '../api/mockData';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const locations = ['All Locations', ...new Set(INVENTORY_DATA.map(item => item.location))];
  const statuses = ['All Status', 'In Sync', 'Critical', 'Syncing...'];

  const filteredData = useMemo(() => {
    return INVENTORY_DATA.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           item.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = selectedLocation === 'All Locations' || item.location === selectedLocation;
      const matchesStatus = selectedStatus === 'All Status' || item.status === selectedStatus;
      return matchesSearch && matchesLocation && matchesStatus;
    });
  }, [searchTerm, selectedLocation, selectedStatus]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'In Sync': return <CheckCircle2 size={14} className="text-success" />;
      case 'Critical': return <AlertTriangle size={14} className="text-danger" />;
      case 'Syncing...': return <RefreshCw size={14} className="text-primary animate-spin" />;
      default: return null;
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'In Sync': return 'bg-success/10 text-success border-success/20';
      case 'Critical': return 'bg-danger/10 text-danger border-danger/20';
      case 'Syncing...': return 'bg-primary/10 text-primary border-primary/20';
      default: return 'bg-surface border-border-subtle text-text-muted';
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">Inventory Explorer</h1>
          <p className="text-text-muted font-medium text-sm flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-success"></span>
            Real-time SKU auditing across {locations.length - 1} operational nodes.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-surface border border-border-subtle hover:border-text-muted px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
            <Download size={16} />
            Export CSV
          </button>
          <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2 active:scale-95">
            <Plus size={18} />
            Add SKU
          </button>
        </div>
      </header>

      {/* Advanced Filters Bar */}
      <div className="glass-card p-4 mb-6 flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[300px] relative group">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search by SKU, product name, or category..." 
            className="w-full bg-background border border-border-subtle rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-primary outline-none transition-all placeholder:text-text-muted/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <select 
              className="appearance-none bg-background border border-border-subtle rounded-xl py-2.5 pl-9 pr-8 text-sm outline-none focus:border-primary transition-all cursor-pointer hover:bg-surface-hover/50"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <select 
              className="appearance-none bg-background border border-border-subtle rounded-xl py-2.5 pl-9 pr-8 text-sm outline-none focus:border-primary transition-all cursor-pointer hover:bg-surface-hover/50"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {statuses.map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
          
          <button 
            onClick={() => { setSearchTerm(''); setSelectedLocation('All Locations'); setSelectedStatus('All Status'); }}
            className="text-xs text-text-muted hover:text-white font-bold px-3 py-2 hover:bg-surface rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* High-Density Table */}
      <div className="glass-card overflow-hidden border border-border-subtle/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-hover/20 text-text-muted text-[10px] uppercase tracking-[0.15em] border-b border-border-subtle">
                <th className="px-6 py-4 font-extrabold">Product & SKU</th>
                <th className="px-6 py-4 font-extrabold text-center">Location Node</th>
                <th className="px-6 py-4 font-extrabold text-center">On Hand</th>
                <th className="px-6 py-4 font-extrabold text-center">Reserved</th>
                <th className="px-6 py-4 font-extrabold text-center text-primary">Sellable</th>
                <th className="px-6 py-4 font-extrabold text-center">Integrity Status</th>
                <th className="px-6 py-4 font-extrabold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle/30">
              {filteredData.length > 0 ? filteredData.map((item, idx) => (
                <tr key={idx} className="hover:bg-surface-hover/30 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-primary border border-border-subtle group-hover:border-primary/30 transition-colors">
                          <Package size={20} />
                       </div>
                       <div className="flex flex-col">
                         <span className="text-sm font-bold text-white mb-0.5 group-hover:text-primary transition-colors">{item.sku}</span>
                         <span className="text-xs text-text-muted truncate max-w-[200px]">{item.name}</span>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-xs font-medium text-text-muted inline-flex items-center gap-1.5">
                      <MapPin size={12} className="opacity-50" />
                      {item.location}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-sm">{item.stock}</td>
                  <td className="px-6 py-4 text-center text-text-muted text-sm">{item.reserved}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-black text-primary bg-primary/5 px-2.5 py-1 rounded-md border border-primary/10">
                      {item.available}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${getStatusClass(item.status)}`}>
                        {getStatusIcon(item.status)}
                        {item.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-text-muted hover:text-white hover:bg-surface rounded-lg transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                   <td colSpan="7" className="px-6 py-20 text-center text-text-muted">
                      <div className="flex flex-col items-center gap-2 opacity-30">
                        <Search size={40} />
                        <p className="text-lg font-bold mt-2">No matching SKU found</p>
                        <p className="text-sm">Try adjusting your search criteria or node location filter.</p>
                      </div>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-text-muted font-bold bg-surface/10">
           <span>Showing <span className="text-white">{filteredData.length}</span> entries</span>
           <div className="flex gap-2">
             <button className="px-3 py-1.5 rounded-md hover:bg-surface transition-colors opacity-50 cursor-not-allowed">Previous</button>
             <button className="px-3 py-1.5 rounded-md hover:bg-surface transition-colors border border-border-subtle">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;