"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}

/** Label + input/textarea slot + animated error message. */
export default function FormField({ label, htmlFor, required, error, children, className }: FormFieldProps) {
  return (
    <div className={className ?? "mb-7"}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-content mb-2">
        {label} {required && <span className="text-error">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-error text-sm mt-1.5"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
