import React, { useState, createContext, useContext } from 'react';
import { Toast } from '../components/Toast';
interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}
const ToastContext = createContext<ToastContextType | undefined>(undefined);
export function ToastProvider({ children }: {children: ReactNode;}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const showToast = (
  message: string,
  type: 'success' | 'error' | 'info' = 'success') =>
  {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [
    ...prev,
    {
      id,
      message,
      type
    }]
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  };
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  return (
    <ToastContext.Provider
      value={{
        showToast
      }}>
      
      {children}
      <div className="fixed bottom-24 lg:bottom-6 right-4 lg:right-6 left-4 lg:left-auto z-[100] flex flex-col gap-2 items-center lg:items-end pointer-events-none">
        {toasts.map((toast) =>
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)} />

        )}
      </div>
    </ToastContext.Provider>);

}
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}