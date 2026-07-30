import * as React from 'react';
import { motion } from 'framer-motion';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onDragEnter' | 'onDragExit' | 'onDragLeave' | 'onDragOver' | 'onDrop' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  loading?: boolean;
  success?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', loading = false, success = false, children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden';
    
    const variants = {
      primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md',
      secondary: 'bg-white text-gray-700 border-2 border-gray-200',
      ghost: 'text-gray-700 bg-transparent',
      outline: 'border-2 border-gray-200 text-gray-700 bg-transparent',
      destructive: 'bg-red-600 text-white shadow-md',
    };
    
    const sizes = {
      default: 'h-12 px-6 rounded-xl min-h-[44px]',
      sm: 'h-10 px-4 rounded-lg text-sm min-h-[40px]',
      lg: 'h-14 px-8 rounded-xl text-base min-h-[48px]',
      icon: 'h-12 w-12 rounded-xl min-h-[44px] min-w-[44px]',
    };
    
    return (
      <motion.button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`}
        disabled={disabled || loading}
        whileHover={!disabled && !loading ? { scale: 1.02, y: -2 } : {}}
        whileTap={!disabled && !loading ? { scale: 0.98, y: 0 } : {}}
        animate={success ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        {...props}
      >
        {/* Ripple effect */}
        <span className="absolute inset-0 rounded-xl" />
        
        {loading ? (
          <div className="flex items-center gap-2">
            <motion.div
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
            <span className="opacity-0">{children}</span>
          </div>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
