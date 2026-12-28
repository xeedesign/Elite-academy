import {
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {Link, type To} from 'react-router-dom';

function useMagnetic<T extends HTMLElement>(strength = 0.22) {
  const ref = useRef<T>(null);
  const [offset, setOffset] = useState({x: 0, y: 0});

  const handleMouseMove = (event: MouseEvent<T>) => {
    if (
      (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setOffset({x: dx * strength, y: dy * strength});
  };

  const handleMouseLeave = () => {
    setOffset({x: 0, y: 0});
  };

  return {
    ref,
    style: {
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      transition:
        offset.x === 0 && offset.y === 0
          ? 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 0.08s linear',
    },
    handleMouseMove,
    handleMouseLeave,
  };
}

interface MagneticLinkProps {
  to: To;
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  ariaLabel?: string;
  state?: unknown;
}

export function MagneticLink({
  to,
  children,
  className = '',
  strength = 0.2,
  onClick,
  ariaLabel,
  state,
}: MagneticLinkProps) {
  const {ref, style, handleMouseMove, handleMouseLeave} = useMagnetic<HTMLAnchorElement>(strength);
  return (
    <Link
      to={to}
      state={state}
      ref={ref}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </Link>
  );
}

interface MagneticAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticAnchor({
  href,
  children,
  className = '',
  strength = 0.2,
  ...rest
}: MagneticAnchorProps) {
  const {ref, style, handleMouseMove, handleMouseLeave} = useMagnetic<HTMLAnchorElement>(strength);
  return (
    <a
      href={href}
      ref={ref}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`cursor-pointer ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.2,
  ...rest
}: MagneticButtonProps) {
  const {ref, style, handleMouseMove, handleMouseLeave} = useMagnetic<HTMLButtonElement>(strength);
  return (
    <button
      ref={ref}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`cursor-pointer ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
