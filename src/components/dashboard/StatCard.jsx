import React from 'react';

const StatCard = ({ title, value, subValue, trend, icon: Icon, statusColor = 'primary' }) => {
  const statusColors = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
  };

  return (
    <div className="glass-card p-6 flex flex-col gap-4 hover:border-text-muted/30 transition-all group active:scale-[0.98]">
      <div className="flex items-center justify-between">
        <div className={`p-2.5 rounded-lg border ${statusColors[statusColor]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
            trend.startsWith('+') ? 'text-success bg-success/10' : 'text-danger bg-danger/10'
          }`}>
            {trend}
          </div>
        )}
      </div>
      
      <div>
        <p className="text-text-muted text-sm font-medium mb-1 uppercase tracking-wider">{title}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
          {subValue && (
            <span className="text-xs text-text-muted font-medium italic">{subValue}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
