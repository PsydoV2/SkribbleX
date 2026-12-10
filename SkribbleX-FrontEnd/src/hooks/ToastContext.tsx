// src/hooks/ToastContext.tsx
"use client";
import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCircleCheck, LuCircleAlert, LuInfo, LuTriangleAlert, LuX } from "react-icons/lu";
import styles from "@/styles/Toast.module.css";

export type ToastType = "success" | "error" | "info" | "warning";

type Toast = {
  id: number;
  type: ToastType;
  message: string;
  duration: number;
};

export type ToastContextType = {
  /** duration in seconds */
  showToast: (type: ToastType, message: string, duration?: number) => void;
};

const ICONS: Record<ToastType, React.ComponentType> = {
  success: LuCircleCheck,
  error: LuCircleAlert,
  info: LuInfo,
  warning: LuTriangleAlert,
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (type: ToastType, message: string, duration = 3) => {
      const id = ++nextId.current;
      // Keep the stack short — oldest drop off first
      setToasts((prev) => [...prev.slice(-3), { id, type, message, duration }]);
      setTimeout(() => dismiss(id), duration * 1000);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className={styles.toastContainer} aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const Icon = ICONS[t.type];
            return (
              <motion.div
                key={t.id}
                layout
                className={`${styles.toast} ${styles[t.type]}`}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                role={t.type === "error" ? "alert" : "status"}
              >
                <span className={styles.icon}>
                  <Icon />
                </span>
                <span className={styles.message}>{t.message}</span>
                <button
                  className={styles.close}
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss"
                >
                  <LuX />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider />");
  return ctx;
};
