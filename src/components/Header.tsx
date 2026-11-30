import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { links, navigation } from '../data/content';
import { Brand, ButtonLink, TextLink } from './ui';

export function Header({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!open || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1001px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`} aria-current={activeSection === item.id ? 'location' : undefined}>{item.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <ButtonLink href={links.discord} className="header-discord">JOIN DISCORD</ButtonLink>
            <ButtonLink href={links.whop} variant="secondary" className="header-whop">WHOP</ButtonLink>
            <button type="button" className="mobile-menu-button" aria-label="Open navigation menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}><span>MENU</span><Menu size={21} strokeWidth={1.5} /></button>
          </div>
        </div>
      </header>
      <dialog id="mobile-navigation" ref={drawerRef} className="mobile-drawer" aria-label="ClipBlox navigation" onCancel={(event) => { event.preventDefault(); setOpen(false); }} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
        <div className="drawer-content">
          <div className="drawer-top"><Brand onNavigate={() => setOpen(false)} /><button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close navigation menu"><X size={22} /></button></div>
          <p className="eyebrow drawer-eyebrow">FIND YOUR NEXT MOVE</p>
          <nav aria-label="Mobile navigation" className="mobile-nav-links">
            {navigation.map((item, index) => <a href={`#${item.id}`} key={item.id} onClick={() => setOpen(false)} className={activeSection === item.id ? 'is-active' : ''} aria-current={activeSection === item.id ? 'location' : undefined}><span className="mono mobile-nav-number">0{index + 1}</span><span>{item.label}</span><ArrowUpRight size={20} strokeWidth={1.5} /></a>)}
          </nav>
          <div className="drawer-actions"><ButtonLink href={links.discord}>JOIN DISCORD</ButtonLink><ButtonLink href={links.whop} variant="secondary">EXPLORE OUR WHOP</ButtonLink></div>
          <TextLink href={links.business}>VIEW OUR BUSINESS PORTFOLIO</TextLink>
          <p className="drawer-note">Creators. Clippers. Community.<br />Welcome to the network.</p>
        </div>
      </dialog>
    </>
  );
}
