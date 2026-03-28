import React from 'react';
import { ShoppingBag, Clock, User, Hash, Box, ArrowRight, ExternalLink, Filter, Download, AlertTriangle } from 'lucide-react';
import { RESERVATIONS_DATA } from '../api/mockData';

const Reservations = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <ShoppingBag size={20} className="text-primary" />
             <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase">Reservation Engine</h1>
          </div>
          <p className="text-text-muted font-medium text-sm">Monitor stock "soft-locks" from pending orders and digital carts across all nodes.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-surface border border-border-subtle hover:border-text-muted px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
            <Download size={16} />
            Export Data
          </button>
          <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2 active:scale-95">
            <Filter size={18} />
            Refine View
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8">
        <div className="glass-card overflow-hidden border border-border-subtle/50">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-hover/20 text-text-muted text-[10px] uppercase tracking-[0.15em] border-b border-border-subtle">
                  <th className="px-6 py-5 font-extrabold flex items-center gap-2"><Hash size={12} /> Reservation ID</th>
                  <th className="px-6 py-5 font-extrabold"><Box size={12} className="inline mr-2" />SKU & Product</th>
                  <th className="px-6 py-5 font-extrabold text-center">Quantity</th>
                  <th className="px-6 py-5 font-extrabold"><User size={12} className="inline mr-2" />Customer Authority</th>
                  <th className="px-6 py-5 font-extrabold"><Clock size={12} className="inline mr-2" />Lease Expiry</th>
                  <th className="px-6 py-5 font-extrabold text-center">Status Protocol</th>
                  <th className="px-6 py-5 font-extrabold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/30">
                {RESERVATIONS_DATA.map((res) => (
                  <tr key={res.id} className="hover:bg-surface-hover/30 transition-all group">
                    <td className="px-6 py-5">
                       <span className="text-sm font-black text-primary bg-primary/5 px-2.5 py-1 rounded-md border border-primary/10 font-mono">
                          {res.id}
                       </span>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex flex-col">
                          <span className="text-sm font-bold text-white group-hover:text-primary transition-colors">{res.sku}</span>
                          <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-0.5 opacity-60">System Locked SKU</span>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <span className="text-sm font-bold bg-surface px-3 py-1 rounded-lg border border-border-subtle">
                          {res.quantity}
                       </span>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-surface-hover flex items-center justify-center text-[10px] font-bold border border-border-subtle">
                             {res.customer.charAt(0)}
                          </div>
                          <span className="text-xs font-semibold text-text-muted">{res.customer}</span>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${res.status === 'Active' ? 'bg-success animate-pulse' : 'bg-text-muted opacity-30'}`}></div>
                        <span className="text-xs font-bold text-white/80">{res.expires}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                        res.status === 'Active' ? 'bg-primary/10 text-primary border-primary/20' : 
                        'bg-surface-hover/50 text-text-muted border-border-subtle opacity-50'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                       <button className="p-2 text-text-muted hover:text-white hover:bg-primary/10 hover:text-primary rounded-lg transition-all group/btn">
                          <ExternalLink size={16} className="group-hover/btn:scale-110 transition-transform" />
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 border-t border-border-subtle/50 bg-surface/10 flex items-center justify-center">
             <button className="text-[10px] uppercase font-black tracking-[0.2em] text-text-muted hover:text-primary transition-colors flex items-center gap-2 group">
                Fetch More Reservation Logs
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        </div>
        
        {/* Policy Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-surface/50 border border-border-subtle rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                 <Clock size={24} />
              </div>
              <div>
                 <h5 className="font-bold text-white mb-1">Reservation Policy</h5>
                 <p className="text-xs text-text-muted leading-relaxed">Stock is hard-locked for <span className="text-primary font-bold">15 minutes</span>. If order is not finalized, inventory is automatically returned to global pool.</p>
              </div>
           </div>
           
           <div className="bg-surface/50 border border-border-subtle rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 bg-warning/10 rounded-xl text-warning shrink-0">
                 <AlertTriangle size={24} />
              </div>
              <div>
                 <h5 className="font-bold text-white mb-1">Drift Protection</h5>
                 <p className="text-xs text-text-muted leading-relaxed">System validates physical stock availability <span className="text-warning font-bold">twice</span> before committing soft-locks to prevent overselling.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;