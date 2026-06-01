import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}
export function Toast({ message, type, onClose }: ToastProps) {
  const config = {
    success: {
      bg: 'bg-primary',
      icon: CheckCircle
    },
    error: {
      bg: 'bg-red-500',
      icon: AlertCircle
    },
    info: {
      bg: 'bg-blue-500',
      icon: Info
    }
  }[type];
  const Icon = config.icon;
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}
      exit={{
        opacity: 0,
        y: 20,
        scale: 0.95
      }}
      className={`pointer-events-auto flex items-center gap-3 ${config.bg} text-white px-4 py-3 rounded-2xl shadow-lg max-w-sm`}>
      
      <Icon className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium flex-1">{message}</span>
      <button onClick={onClose} className="opacity-70 hover:opacity-100">
        <X className="w-4 h-4" />
      </button>
    </motion.div>);

}