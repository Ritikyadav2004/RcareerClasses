import { Link } from 'react-router-dom';

const variants = {
  gold: 'bg-gold-gradient text-[#4A0608] font-bold shadow-gold hover:brightness-105',
  crimson: 'bg-crimson-gradient text-white font-bold shadow-md hover:brightness-110',
  'outline-light':
    'border-2 border-white/60 text-white bg-white/10 hover:bg-white/20 font-semibold',
  'outline-crimson':
    'border-2 border-[#990B15] text-[#990B15] hover:bg-[#990B15] hover:text-white font-semibold',
};

export default function Button({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  className = '',
  children,
  ...rest
}) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-heading transition-all duration-200 active:scale-[0.98] ${
    variants[variant] || variants.gold
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={base} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={base} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base} {...rest}>
      {children}
    </button>
  );
}
