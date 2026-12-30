import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-[#783B3B] text-[#F3F0EB] border border-[#783B3B] hover:bg-[#8E4646] hover:border-[#8E4646]',
  outline:
    'bg-transparent text-[#F3F0EB] border border-[#F3F0EB]/35 hover:border-[#F3F0EB] hover:bg-[#F3F0EB] hover:text-[#090909]',
  ghost:
    'bg-transparent text-[#F3F0EB] border border-transparent px-0 hover:text-[#783B3B]',
};

const SIZES = {
  sm: 'px-5 py-2.5 text-[11px] tracking-[0.2em]',
  md: 'px-7 py-3.5 text-[11px] tracking-[0.22em]',
  lg: 'px-9 py-4 text-xs tracking-[0.24em]',
};

export default function Button({
  children,
  to,
  href,
  variant = 'outline',
  size = 'md',
  icon = false,
  className = '',
  type = 'button',
  ...props
}) {
  const isGhost = variant === 'ghost';
  const classes = [
    'group inline-flex items-center justify-center gap-3 font-sans uppercase font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANTS[variant] || VARIANTS.outline,
    isGhost ? 'py-2 text-[11px] tracking-[0.22em]' : SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
