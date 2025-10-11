"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface TodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  isEdit?: boolean;
}

export default function TodoModal({
  isOpen,
  isEdit,
  onClose,
  children,
}: TodoModalProps) {
  useEffect(() => {
    const abort = new AbortController();

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc, { signal: abort.signal });

    return () => {
      abort.abort();
    };
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 backdrop-blur-sm z-40"
            style={{ backgroundColor: "rgba(37, 48, 49, 0.85)" }}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="rounded-3xl shadow-2xl w-full max-w-lg p-6 bg-[var(--dark-slate-gray)]"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold color-[var(--text-primary)]">
                  {isEdit ? "Edit Task" : "Create New Task"}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl transition-colors hover:bg-[rgba(255, 255, 255, 0.1)]"
                  style={{ color: "var(--text-primary)" }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
