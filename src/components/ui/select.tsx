'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

const SelectContext = React.createContext<{
  value?: string;
  onValueChange?: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  onSelect?: (value: string, label: string) => void;
}>({
  value: undefined,
  onValueChange: undefined,
  open: false,
  setOpen: () => {},
  onSelect: undefined,
});

export const Select = ({ value, onValueChange, placeholder = 'Select...', disabled = false, children, className = '' }: SelectProps) => {
  const [open, setOpen] = React.useState(false);
  const [selectedLabel, setSelectedLabel] = React.useState<string>(placeholder);
  const selectRef = React.useRef<HTMLDivElement>(null);

  const handleValueChange = (newValue: string, label: string) => {
    onValueChange?.(newValue);
    setSelectedLabel(label);
    setOpen(false);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <SelectContext.Provider value={{ value, onValueChange, open, setOpen, onSelect: handleValueChange }}>
      <div ref={selectRef} className={`relative ${className}`}>
        <SelectTrigger disabled={disabled} onClick={() => !disabled && setOpen(!open)}>
          <span className={value ? 'text-gray-900' : 'text-gray-500'}>{selectedLabel}</span>
          <svg
            className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </SelectTrigger>
        <AnimatePresence>
          {open && (
            <SelectContent>
              {children}
            </SelectContent>
          )}
        </AnimatePresence>
      </div>
    </SelectContext.Provider>
  );
};

const SelectTrigger = ({ disabled, onClick, children }: { disabled: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className="w-full h-12 px-4 flex items-center justify-between rounded-xl border-2 border-gray-200 bg-white text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed hover:border-gray-300 transition-all"
  >
    {children}
  </button>
);

const SelectContent = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-lg max-h-60 overflow-auto"
  >
    <div className="py-1">{children}</div>
  </motion.div>
);

export const SelectItem = ({ value, children, disabled = false }: SelectItemProps) => {
  const { value: selectedValue, onSelect } = React.useContext(SelectContext);
  const isSelected = selectedValue === value;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => !disabled && onSelect?.(value, children as string)}
      className={`w-full px-4 py-3 text-left flex items-center justify-between transition-colors ${
        isSelected ? 'bg-blue-50 text-blue-900' : 'text-gray-700 hover:bg-gray-50'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span>{children}</span>
      {isSelected && (
        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  );
};
