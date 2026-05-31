/**
 * @param {{ variant?: 'primary' | 'secondary' | 'danger' | 'ghost', size?: 'sm' | 'md', children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>} props
 */
export function Button({ variant = 'secondary', size = 'md', children, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-1.5 font-condensed font-semibold rounded-lg transition-all duration-150 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg';
  const sizes = {
    sm: 'px-3 py-1.5 text-sm h-8',
    md: 'px-4 py-2 text-base h-11',
  };
  const variants = {
    primary: 'bg-teal text-bg hover:bg-teal-dark',
    secondary: 'bg-white/5 text-white/80 hover:bg-white/10 border border-white/10',
    danger: 'bg-danger/20 text-danger hover:bg-danger/30 border border-danger/30',
    ghost: 'text-white/60 hover:text-white hover:bg-white/5',
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
