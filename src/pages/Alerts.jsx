import React, { useState, useMemo } from 'react';
import { 
  BellRing, 
  Search, 
  MapPin, 
  AlertTriangle, 
  Filter, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  Clock,
  MoreVertical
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
import StatCard from '../components/dashboard/StatCard';
import { ALERTS_DATA } from '../api/mockData';
import { useToast } from '../components/shared/ToastContext';

const Alerts = () => {
  const { addToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All Severities');

  const filteredAlerts = useMemo(() => {
    return ALERTS_DATA.filter(alert => {
      const matchesSearch = alert.sku.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           alert.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSeverity = severityFilter === 'All Severities' || alert.level === severityFilter.toLowerCase();
      return matchesSearch && matchesSeverity;
    });
  }, [searchTerm, severityFilter]);

  const handleResolve = (sku) => {
    addToast(`Global Stock Audit Triggered for ${sku}`, 'primary');
    setTimeout(() => {
      addToast(`Sync protocol completed. Alert resolved.`, 'success');
    }, 1200);
  };

  const tableColumns = [
    { title: 'Severity', className: 'w-[10%]' },
    { title: 'Node Location', className: 'text-center' },
    { title: 'Anomaly Details', className: 'w-[40%]' },
    { title: 'SKU affected', className: 'text-center' },
    { title: 'Protocol Actions', className: 'text-right' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white uppercase italic flex items-center gap-3">
            <BellRing className="text-primary" size={28} />
            Alert Monitoring
          </h1>
          <p className="text-sm font-medium text-text-muted mt-1">
            Analyzing <span className="text-white font-bold">edge anomalies</span> and potential inventory drift.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary">
             <CheckCircle2 size={16} className="mr-2" />
             Mark All Resolved
          </Button>
          <Button variant="primary">
             <ShieldAlert size={18} className="mr-2" />
             Emergency Audit
          </Button>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Alerts" value={ALERTS_DATA.length} icon={BellRing} trend="+2" />
        <StatCard title="Critical (High)" value="4" statusColor="danger" trend="+1" icon={AlertTriangle} />
        <StatCard title="Mean Time To Resolve" value="12m" subValue="avg" statusColor="success" icon={Clock} />
        <StatCard title="Drift Threshold" value="0.5%" subValue="current" statusColor="warning" icon={Filter} />
      </div>

      {/* Toolbar */}
      <Card padding="p-4" className="flex flex-wrap items-center gap-4 bg-surface/20">
        <div className="flex-1 min-w-[300px]">
           <Input 
             placeholder="Search alerts, messages or location nodes..." 
             icon={Search} 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
        <select 
          className="bg-surface border border-border-subtle rounded-xl py-2.5 px-4 text-xs font-bold appearance-none outline-none focus:border-primary transition-colors cursor-pointer text-white"
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
        >
          <option value="All Severities">All Severities</option>
          <option value="High">High Severity Only</option>
          <option value="Medium">Medium Severity Only</option>
        </select>
        <Button variant="secondary" size="md" className="p-2.5">
           <Filter size={18} />
        </Button>
      </Card>

      {/* High Visibility Danger Alert Panel (if any critical) */}
      {filteredAlerts.some(a => a.level === 'high') && (
        <div className="p-4 rounded-2xl bg-danger/5 border border-danger/20 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-pulse">
           <div className="flex items-center gap-3">
              <div className="p-2 bg-danger/10 rounded-lg text-danger">
                 <AlertTriangle size={20} />
              </div>
              <p className="text-sm font-bold text-white uppercase italic tracking-tight">
                 Critical data drift detected in <span className="text-danger">HQ Warehouse</span> nodes. Immediate manual intervention required.
              </p>
           </div>
           <Button variant="danger" size="sm">Launch Rapid Audit</Button>
        </div>
      )}

      {/* Alerts Table */}
      <TableContainer>
        <TableHeader columns={tableColumns} />
        <tbody className="divide-y divide-border-subtle/30">
          {filteredAlerts.length > 0 ? filteredAlerts.map((alert) => (
            <tr key={alert.id} className="hover:bg-surface-hover/20 transition-colors group">
              <td className="px-6 py-4">
                 <div className="flex justify-center">
                    <Badge variant={
                      alert.level === 'high' ? 'danger' : 
                      alert.level === 'medium' ? 'warning' : 'primary'
                    }>
                      {alert.level}
                    </Badge>
                 </div>
              </td>
              <td className="px-6 py-4 text-center">
                <Badge variant="neutral" className="bg-background/40">
                   <MapPin size={10} className="mr-1 opacity-50" />
                   {alert.location}
                </Badge>
              </td>
              <td className="px-6 py-4">
                 <div className="flex flex-col">
                    <p className="text-sm font-bold text-white leading-relaxed">
                       {alert.message}
                    </p>
                    <span className="text-[10px] font-black uppercase text-text-muted mt-1 tracking-widest">Type: {alert.type}</span>
                 </div>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-xs font-mono font-bold text-primary group-hover:text-white transition-colors">
                   {alert.sku}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                 <div className="flex items-center justify-end gap-2">
                    <Button variant="secondary" size="sm" onClick={() => handleResolve(alert.sku)}>
                       Resolve Anomaly
                    </Button>
                    <button className="p-2 text-text-muted hover:text-white transition-colors">
                       <MoreVertical size={16} />
                    </button>
                 </div>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan={5}>
                <EmptyState 
                  icon={BellRing} 
                  title="Zero Operational Alerts" 
                  message="System sync health is currently 100%. No anomalies detected in current visibility window."
                />
              </td>
            </tr>
          )}
        </tbody>
      </TableContainer>
    </div>
  );
};

export default Alerts;
