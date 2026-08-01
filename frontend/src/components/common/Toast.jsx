import React from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = () => {
  const { toast, showToast } = useAuth();

  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
        className="fixed bottom-6 right-6 z-50 max-w-md"
      >
        <div className="bg-black/95 border-2 border-white rounded-lg p-4 shadow-2xl flex items-start gap-3.5 backdrop-blur-xl">
          <div className={`p-1 rounded-full mt-0.5 ${isSuccess ? 'bg-white text-black' : 'bg-red-500 text-white'}`}>
            {isSuccess ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
              {isSuccess ? 'OPERATION SUCCESS' : 'OPERATION ERROR'}
            </h4>
            <p className="text-xs text-cyber-muted mt-0.5 leading-relaxed truncate font-mono">
              {toast.message.replace(/^OPERATION SUCCESS\s*|^OPERATION ERROR\s*/i, '')}
            </p>
          </div>
          <button
            onClick={() => showToast(null)}
            className="text-cyber-muted hover:text-white transition-colors p-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
