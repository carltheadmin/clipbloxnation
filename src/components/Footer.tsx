import { ArrowUp } from 'lucide-react';
import { links, socialChannels } from '../data/content';
import { Brand, TextLink } from './ui';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand"><Brand footer /><p>A Roblox-focused clipping network.<br />Connecting creators, clippers, and brands through content that moves.</p><span className="mono footer-brand-note">BUILT AROUND THE COMMUNITY.</span></div>
          <nav className="footer-column" aria-label="Footer navigation"><h2>THE NETWORK</h2><a href="#about">About ClipBlox</a><a href="#tutorials">Tutorials</a><a href="#campaigns">Campaign announcements</a><a href="#portfolio">Selected work</a><a href="#brands">Brand partnerships</a><a href="#faq">Frequently asked questions</a></nav>
          <div className="footer-column"><h2>STAY CONNECTED</h2><div className="footer-social-links">{socialChannels.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">{social.name}</a>)}<a href={links.whop} target="_blank" rel="noopener noreferrer">Whop</a><a href={links.email}>Email</a></div><p className="footer-social-note">Different platforms.<br />One ClipBlox community.</p></div>
          <div className="footer-column footer-business"><h2>LET’S TALK BUSINESS</h2><p>Partnerships start with a conversation.</p><a className="footer-email" href={links.email}>{links.emailAddress}</a><TextLink href={links.business}>BUSINESS PORTFOLIO</TextLink><a className="footer-inquiry" href={links.discord} target="_blank" rel="noopener noreferrer">Start an inquiry on Discord</a></div>
        </div>
        <div className="footer-bottom"><p>© 2026 ClipBlox. All rights reserved.</p><span className="mono">CREATOR CONTENT. COMMUNITY POWERED.</span><a href="#home">BACK TO TOP<ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" /></a></div>
      </div>
    </footer>
  );
}
