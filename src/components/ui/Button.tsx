import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
<<<<<<< HEAD
  const base = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
=======
  const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 ease-out touch-manipulation active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
>>>>>>> master

  const variants = {
    primary: 'btn-primary bg-forest text-white hover:bg-forest/90 focus:ring-forest/50',
    secondary: 'bg-gold/10 text-gold-dark border border-gold/30 hover:bg-gold/20 focus:ring-gold/50',
    ghost: 'text-foreground hover:bg-foreground/5 focus:ring-foreground/20',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500/50',
  };

  const sizes = {
<<<<<<< HEAD
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2',
=======
    sm: 'min-h-10 px-3.5 py-2 text-sm gap-1.5',
    md: 'min-h-11 px-4 py-2.5 text-base gap-2',
    lg: 'min-h-12 px-6 py-3 text-base gap-2',
>>>>>>> master
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}
