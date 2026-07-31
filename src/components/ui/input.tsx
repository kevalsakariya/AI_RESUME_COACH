import * as React from 'react';
import { HTMLMotionProps, motion } from 'framer-motion';

export interface InputProps extends HTMLMotionProps<'input'> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error = false, ...props }, ref) => {
    return (
      <motion.input
        type={type}
        ref={ref}
        className={`flex h-12 w-full rounded-xl border bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-200 ease-out focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
          error
            ? 'border-red-500 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2'
            : 'border-gray-200 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'
        } ${className || ''}`}
        whileFocus={{ scale: 1.01 }}
        transition={{ duration: 0.2 }}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };
