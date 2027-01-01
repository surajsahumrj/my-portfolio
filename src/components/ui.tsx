import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'border-white/10 bg-white/5 text-white shadow-xl hover:-translate-y-0.5 hover:bg-white/10',
        neon:
          'border-transparent bg-gradient-to-r from-accent via-accent2 to-accent3 text-black shadow-[0_0_30px_rgba(94,234,212,0.22)] hover:scale-[1.02]',
        ghost: 'border-white/8 bg-transparent text-white/85 hover:border-white/20 hover:bg-white/5',
      },
      size: {
        default: 'h-12',
        sm: 'h-10 px-4 text-xs',
        lg: 'h-14 px-7 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);
Button.displayName = 'Button';

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl',
        'shadow-[0_20px_80px_rgba(0,0,0,0.35)]',
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

export const Badge = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm',
        className,
      )}
      {...props}
    />
  ),
);
Badge.displayName = 'Badge';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'h-12 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-accent/60 focus:bg-white/[0.07]',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'min-h-[140px] w-full rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-accent/60 focus:bg-white/[0.07]',
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = 'Textarea';

export function SectionShell({
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('relative mx-auto w-full max-w-8xl px-5 py-24 sm:px-8 lg:px-12', className)}>
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-accent/90">{eyebrow}</p>
        <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/68 sm:text-lg">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}