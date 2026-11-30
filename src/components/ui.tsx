import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Brand({ footer = false, onNavigate }: { footer?: boolean; onNavigate?: () => void }) {
  return (
    <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#home" onClick={onNavigate}>
      <img className="brand-image" src="/clipblox-logo.png" width="48" height="48" alt="" fetchPriority="high" />
      <span className="brand-type">
        <span className="brand-name">CLIPBLOX</span>
        <span className="brand-tagline">ROBLOX CLIPPING NETWORK</span>
      </span>
    </a>
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'text';
  children: ReactNode;
  arrow?: boolean;
};

export function ButtonLink({ variant = 'primary', children, arrow = true, className = '', href = '', ...props }: ButtonLinkProps) {
  const external = href.startsWith('http');
  return (
    <a href={href} className={`button button-${variant} ${className}`} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
      <span>{children}</span>
      {arrow && <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" className="button-arrow" />}
    </a>
  );
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <p className="section-label"><span>{number}</span><span className="label-slash">//</span>{children}</p>;
}

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const external = href.startsWith('http');
  return <a className={`text-link ${className}`} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" /></a>;
}
