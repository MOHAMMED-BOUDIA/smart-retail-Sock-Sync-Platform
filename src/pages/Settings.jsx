import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Shield, 
  Zap, 
  Globe, 
  Cpu, 
  Save, 
  Copy, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  Cloud, 
  Database,
  Lock,
  User,
  Bell,
  Monitor,
  DatabaseZap,
  HardDrive,
  Key
} from 'lucide-react';
import { 
  Card, 
  Button, 
  Badge, 
  Input, 
  SectionHeader 
} from '../components/shared/BaseUI';
import { useToast } from '../components/shared/ToastContext';

const SettingsItem = ({ icon: Icon, title, description, children, divider = true }) => (
  <div className={`py-6 ${divider ? 'border-b border-border-subtle/30' : ''}`}>
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
      <div className="flex gap-4">
        <div className="p-2.5 bg-surface rounded-xl border border-border-subtle h-fit text-primary">
          <Icon size={20} />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-white tracking-tight">{title}</h4>
          <p className="text-xs text-text-muted leading-relaxed max-w-md">
            {description}
          </p>
        </div>
      </div>
      <div className="w-full md:w-auto min-w-[200px]">
        {children}
      </div>
    </div>
  </div>
);

const Settings = () => {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('General');
  const [buffer, setBuffer] = useState(10);
  const [syncInterval, setSyncInterval] = useState(5);
  const [autoResolve, setAutoResolve] = useState(true);

  const handleSave = () => {
    addToast('Configuration profiles updated successfully', 'success');
  };

  const tabs = [
    { name: 'General', icon: Monitor },
    { name: 'Inventory Engine', icon: Cpu },
    { name: 'Security & API', icon: Lock },
    { name: 'Notifications', icon: Bell }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white uppercase italic flex items-center gap-3">
            <SettingsIcon className="text-primary" size={28} />
            System Configuration
          </h1>
          <p className="text-sm font-medium text-text-muted mt-1">
            Fine-tune the <span className="text-white font-bold">synchronization engine</span> and operational protocols.
          </p>
        </div>
        <Button variant="primary" onClick={handleSave}>
          <Save size={18} className="mr-2" />
          Commit Changes
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Nav */}
        <aside className="w-full lg:w-64 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all border ${
                  activeTab === tab.name
                    ? 'bg-primary/10 border-primary/30 text-primary'
                    : 'bg-transparent border-transparent text-text-muted hover:bg-surface/50 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {tab.name}
              </button>
            );
          })}
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          <Card padding="p-8" className="border-border-subtle/50">
            <SectionHeader 
              title={activeTab} 
              description={`Manage your ${activeTab.toLowerCase()} preferences and system behavior.`}
            />

            {activeTab === 'General' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                <SettingsItem 
                  icon={Globe}
                  title="Platform Identifier"
                  description="The public name for this sync instance used in node handshakes."
                >
                  <Input defaultValue="SOCK-SYNC-PRO-01" />
                </SettingsItem>

                <SettingsItem 
                  icon={HardDrive}
                  title="Persistence Mode"
                  description="Choose how local node data is cached between cloud syncs."
                >
                  <select className="w-full bg-surface border border-border-subtle rounded-xl py-2.5 px-4 text-xs font-bold appearance-none outline-none focus:border-primary transition-colors text-white">
                    <option>High-Performance (Memory)</option>
                    <option>Durable (LocalDB)</option>
                    <option>Cloud-Only (Real-time)</option>
                  </select>
                </SettingsItem>

                <SettingsItem 
                  icon={Zap}
                  title="Auto-Recovery"
                  description="Automatically attempt to resolve minor stock drifts under 0.2%."
                  divider={false}
                >
                  <div className="flex items-center justify-end">
                    <button 
                      onClick={() => setAutoResolve(!autoResolve)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${autoResolve ? 'bg-primary' : 'bg-surface-hover border border-border-subtle'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${autoResolve ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                </SettingsItem>
              </div>
            )}

            {activeTab === 'Inventory Engine' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                <SettingsItem 
                  icon={Shield}
                  title="Safety Buffer Threshold"
                  description="Percentage of stock to soft-lock to prevent overselling during latency peaks."
                >
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="0" max="25" 
                      value={buffer} 
                      onChange={(e) => setBuffer(parseInt(e.target.value))}
                      className="flex-1 accent-primary h-1.5 rounded-lg appearance-none cursor-pointer bg-surface border border-border-subtle/50"
                    />
                    <span className="text-xl font-black text-primary min-w-[40px] text-right">{buffer}%</span>
                  </div>
                </SettingsItem>

                <SettingsItem 
                  icon={RefreshCw}
                  title="Node Polling Interval"
                  description="Frequency of physical stock checks at local endpoints."
                >
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 5, 10, 15].map((val) => (
                      <button
                        key={val}
                        onClick={() => setSyncInterval(val)}
                        className={`py-2.5 px-4 rounded-xl border text-[10px] font-black uppercase tracking-tight transition-all ${
                          syncInterval === val 
                          ? 'bg-primary/20 border-primary text-primary' 
                          : 'bg-surface border-border-subtle text-text-muted hover:border-text-muted/50'
                        }`}
                      >
                        {val} Minutes
                      </button>
                    ))}
                  </div>
                </SettingsItem>

                <SettingsItem 
                  icon={DatabaseZap}
                  title="Drift Sensitivity"
                  description="How aggressively the system flags inventory anomalies for audit."
                  divider={false}
                >
                  <select className="w-full bg-surface border border-border-subtle rounded-xl py-2.5 px-4 text-xs font-bold appearance-none outline-none focus:border-primary transition-colors text-white">
                    <option>Standard (Recommended)</option>
                    <option>High Visibility</option>
                    <option>Passive Audit</option>
                  </select>
                </SettingsItem>
              </div>
            )}

            {activeTab === 'Security & API' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                <SettingsItem 
                  icon={Key}
                  title="Production API Key"
                  description="Primary key for external integrations and retail node handshakes."
                >
                  <div className="flex gap-2">
                    <Input readOnly type="password" value="sk-sock-sync-7821-xxxx-xxxx" className="font-mono text-[10px]" />
                    <Button variant="secondary" size="md" className="p-2.5" onClick={() => addToast('API Key copied to tray', 'primary')}>
                      <Copy size={16} />
                    </Button>
                  </div>
                </SettingsItem>

                <SettingsItem 
                  icon={Lock}
                  title="2FA Enforcement"
                  description="Require two-factor authentication for all warehouse staff accounts."
                  divider={false}
                >
                  <Badge variant="primary">Enforced</Badge>
                </SettingsItem>
              </div>
            )}

            {activeTab === 'Notifications' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                 <div className="p-8 border border-dashed border-border-subtle/40 rounded-2xl flex flex-col items-center text-center">
                    <Bell size={40} className="text-text-muted/30 mb-4" />
                    <h5 className="text-sm font-bold text-white mb-2">Notification Webhooks</h5>
                    <p className="text-xs text-text-muted max-w-sm mb-6">Connect Slack, Discord, or Email gateways to receive real-time inventory alerts.</p>
                    <Button variant="secondary" size="md">Integrate Webhook</Button>
                 </div>
              </div>
            )}
          </Card>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                   <Cloud size={24} />
                </div>
                <div>
                   <h6 className="text-sm font-bold text-white uppercase italic tracking-tight">Enterprise Sync Active</h6>
                   <p className="text-[10px] font-medium text-primary/70">Last automated backup: 14 mins ago</p>
                </div>
             </div>
             <Button variant="secondary" size="sm" className="bg-background/50 border-primary/20">
                View Server Logs
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
