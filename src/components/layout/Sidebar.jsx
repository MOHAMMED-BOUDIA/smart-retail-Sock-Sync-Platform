import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  CalendarClock, 
  BellRing, 
  Settings as SettingsIcon,
  X 
} from 'lucide-react';
import { cn } from '../../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'Reservations', href: '/reservations', icon: CalendarClock },
  { name: 'Stock Alerts', href: '/alerts', icon: BellRing, badge: 3 },
  { name: 'Settings', href: '/settings', icon: SettingsIcon },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border-subtle flex flex-col transition-transform duration-300 lg:static lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">S</div>
              <span className="font-bold text-xl tracking-tight text-white">SockSync.</span>
            </div>
            <button onClick={onClose} className="lg:hidden text-text-muted hover:text-white">
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-text-muted hover:bg-surface-hover hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="bg-danger text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border-subtle">
          <div className="flex items-center gap-3 cursor-pointer hover:bg-surface-hover p-2 rounded-lg transition-colors">
            <div className="w-9 h-9 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs font-medium text-indigo-400">
              JD
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold truncate text-white">John Doe</span>
              <span className="text-[10px] text-text-muted truncate">Operations Admin</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
