import React from 'react';
import { cn } from '../../utils/cn';

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false,
  children, 
  ...props 
}, ref) => {
  const variants = {
    primary: 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-[0.98]',
    secondary: 'bg-surface border border-border-subtle text-white hover:bg-surface-hover hover:border-text-muted active:scale-[0.98]',
    ghost: 'bg-transparent text-text-muted hover:text-white hover:bg-surface-hover active:scale-[0.95]',
    danger: 'bg-danger/10 text-danger border border-danger/20 hover:bg-danger/20 active:scale-[0.98]',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary/5 active:scale-[0.98]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg',
    md: 'px-5 py-2.5 text-sm font-bold rounded-xl',
    lg: 'px-8 py-4 text-base font-extrabold rounded-2xl',
    icon: 'p-2.5 rounded-xl',
  };

  return (
    <button
      ref={ref}
      disabled={isLoading || props.disabled}
      className={cn(
        'inline-flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

const Badge = ({ 
  children, 
  variant = 'neutral', 
  className 
}) => {
  const variants = {
    neutral: 'bg-surface-hover/50 text-text-muted border-border-subtle',
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
  };

  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

const Card = ({ children, className, hoverEffect = false, padding = 'p-6', glow = false }) => (
  <div className={cn(
    'glass-card overflow-hidden bg-surface/50 border border-border-subtle/50 transition-all duration-500 relative group',
    hoverEffect && 'hover:bg-surface-hover/20 hover:border-primary/30 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-1',
    glow && 'after:absolute after:inset-0 after:bg-primary/5 after:opacity-0 hover:after:opacity-100 after:transition-opacity after:pointer-events-none',
    padding,
    className
  )}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle, action, className, badge }) => (
  <div className={cn("flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8", className)}>
    <div className="space-y-1.5 peer">
      <div className="flex items-center gap-3">
        <h2 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase italic underline decoration-primary/30 decoration-2 underline-offset-8">
          {title}
        </h2>
        {badge && <Badge variant="primary">{badge}</Badge>}
      </div>
      {subtitle && <p className="text-sm font-medium text-text-muted max-w-lg">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

const Input = React.forwardRef(({ label, error, className, icon: Icon, ...props }, ref) => (
  <div className="w-full space-y-2 group">
    {label && (
      <label className="text-xs font-black uppercase tracking-[0.15em] text-text-muted group-focus-within:text-primary transition-colors">
        {label}
      </label>
    )}
    <div className="relative group/field">
      {Icon && (
        <Icon 
          size={16} 
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" 
        />
      )}
      <input
        ref={ref}
        className={cn(
          'w-full bg-surface border border-border-subtle rounded-xl py-2.5 text-sm font-bold placeholder:text-text-muted/40 transition-all outline-none',
          'focus:border-primary focus:ring-4 focus:ring-primary/5',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          Icon ? 'pl-10 pr-4' : 'px-4',
          error && 'border-danger focus:border-danger focus:ring-danger/5',
          className
        )}
        {...props}
      />
    </div>
    {error && <span className="text-[10px] text-danger font-bold uppercase tracking-wider">{error}</span>}
  </div>
));
Input.displayName = 'Input';

const TableContainer = ({ children, className }) => (
  <div className={cn("glass-card overflow-hidden border border-border-subtle/50", className)}>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        {children}
      </table>
    </div>
  </div>
);

const TableHeader = ({ columns }) => (
  <thead>
    <tr className="bg-surface-hover/30 text-text-muted text-[10px] uppercase tracking-[0.2em] border-b border-border-subtle">
      {columns.map((col, idx) => (
        <th key={idx} className={cn("px-6 py-4 font-black", col.className)}>
          {col.title}
        </th>
      ))}
    </tr>
  </thead>
);

const EmptyState = ({ icon: Icon, title, message, action }) => (
  <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 animate-in fade-in zoom-in duration-500">
    <div className="p-6 rounded-3xl bg-surface/50 border border-border-subtle/50 text-text-muted/40 shadow-inner group transition-all hover:scale-105 hover:border-primary/20">
      {Icon && <Icon size={48} strokeWidth={1.5} className="group-hover:text-primary transition-colors" />}
    </div>
    <div className="space-y-1">
      <h3 className="text-xl font-black tracking-tight text-white uppercase italic">{title}</h3>
      <p className="text-sm font-medium text-text-muted max-w-sm mx-auto">{message}</p>
    </div>
    {action && <div className="pt-4">{action}</div>}
  </div>
);

const Skeleton = ({ className, circle = false }) => (
  <div className={cn(
    "animate-pulse bg-surface-hover/50",
    circle ? "rounded-full" : "rounded-xl",
    className
  )} />
);

export { Button, Badge, Card, SectionHeader, Input, TableContainer, TableHeader, EmptyState, Skeleton };
