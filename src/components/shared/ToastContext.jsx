import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'primary') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto min-w-[300px] glass-card p-4 shadow-2xl animate-in slide-in-from-right-10 duration-300 flex items-center gap-3 border-l-4 ${
              toast.type === 'success' ? 'border-l-success' : 
              toast.type === 'danger' ? 'border-l-danger' : 
              toast.type === 'warning' ? 'border-l-warning' : 
              'border-l-primary'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${
              toast.type === 'success' ? 'bg-success' : 
              toast.type === 'danger' ? 'bg-danger' : 
              toast.type === 'warning' ? 'bg-warning' : 
              'bg-primary'
            }`} />
            <span className="text-sm font-bold text-white">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context;
};
