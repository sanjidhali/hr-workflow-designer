import React from 'react';

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

/** Reusable form field wrapper with label and optional required indicator */
export function FormField({ label, required, children }: FormFieldProps) {
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-slate-400 mb-1">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

// ── Shared input class names ──

export const inputClassName =
  'w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-sm text-slate-200 ' +
  'placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 ' +
  'transition-colors';

export const selectClassName =
  'w-full bg-slate-700/50 border border-slate-600 rounded-md px-3 py-2 text-sm text-slate-200 ' +
  'focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors';

export const checkboxClassName =
  'h-4 w-4 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500/50';
