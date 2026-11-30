import { ArrowUpRight } from 'lucide-react';
import { links, socialChannels } from '../data/content';
import { ButtonLink, SectionLabel } from './ui';

export function About() {
  const audiences = [
    { number: '01', title: 'FOR CLIPPERS', description: 'Discover campaigns, improve your editing skills, and turn your creativity into opportunities.', link: 'FIND YOUR NEXT CAMPAIGN', href: '#campaigns' },
    { number: '02', title: 'FOR BRANDS', description: 'Connect with a network of creators who understand the Roblox community and short-form content distribution.', link: 'LET’S WORK TOGETHER', href: '#brands' },
    { number: '03', title: 'FOR CREATORS', description: 'Build experience, develop your content skills, and grow alongside the ClipBlox community.', link: 'START LEARNING', href: '#tutorials' },
  ];
  return (
    <section id="about" className="section-space about-section" aria-labelledby="about-title">
      <div className="site-container">
        <div className="section-heading-row reveal">
          <div><SectionLabel number="01">ABOUT THE NETWORK</SectionLabel><h2 id="about-title" className="section-title">BUILT AROUND CONTENT.<br /><span className="text-secondary">CONNECTED BY CREATORS.</span></h2></div>
          <p className="section-intro">ClipBlox connects talented video editors and content creators with Roblox brands and campaigns. We help transform content into engaging short-form videos across social platforms while building opportunities for experienced and aspiring clippers.</p>
        </div>
        <div className="audience-grid reveal">
          {audiences.map((audience) => <article className="audience-card" key={audience.number}><div className="card-meta"><span>{audience.number} / THE NETWORK</span><ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" /></div><h3>{audience.title}</h3><p>{audience.description}</p><a className="card-link" href={audience.href}>{audience.link}<ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" /></a></article>)}
        </div>
      </div>
    </section>
  );
}

export function Socials() {
  return (
    <section id="connect" className="section-space social-section" aria-labelledby="social-title">
      <div className="site-container">
        <div className="section-heading-row compact reveal"><div><SectionLabel number="02">CONNECT WITH CLIPBLOX</SectionLabel><h2 id="social-title" className="section-title">FIND US ACROSS<br />THE INTERNET.</h2></div><p className="section-intro">Different platforms. One community.<br />Find your people, follow the content, and stay connected with the network.</p></div>
        <div className="social-grid reveal">
          {socialChannels.map((social, index) => <a key={social.name} className={`social-card ${index === 0 ? 'social-card-featured' : ''}`} href={social.url} target="_blank" rel="noopener noreferrer"><div className="social-card-top"><span className="mono">{social.category}</span><ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" /></div><h3>{social.name}</h3><p>{social.description}</p><span className="social-handle">{social.handle}</span></a>)}
          <a className="social-card social-email" href={links.email}><div className="social-card-top"><span className="mono">FOR THE BIGGER CONVERSATIONS</span><ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" /></div><div className="social-email-content"><h3>EMAIL US.</h3><span>{links.emailAddress}</span></div><p>Business inquiries, partnerships, and everything in between.</p></a>
        </div>
      </div>
    </section>
  );
}

export function Campaigns() {
  return (
    <section id="campaigns" className="section-space campaigns-section" aria-labelledby="campaigns-title">
      <div className="site-container">
        <div className="section-heading-row reveal"><div><SectionLabel number="04">CAMPAIGN OPPORTUNITIES</SectionLabel><h2 id="campaigns-title" className="section-title">STAY UPDATED.<br />NEVER MISS A CAMPAIGN.</h2></div><p className="section-intro">New clipping opportunities are announced through our official Discord. Make sure to regularly check the announcements channel so you never miss a new campaign.</p></div>
        <div className="campaign-grid reveal">
          <article className="campaign-card"><div className="campaign-card-top"><span className="mono">01 / COMMUNITY ACCESS</span><span className="campaign-tag">PUBLIC</span></div><div className="campaign-card-copy"><h3>PUBLIC CAMPAIGNS</h3><p>Open opportunities available to eligible members of the community.</p></div><div className="campaign-card-bottom"><ButtonLink href={links.discord} variant="secondary">VIEW PUBLIC CAMPAIGNS</ButtonLink><span className="mono">VIA DISCORD <ArrowUpRight size={13} aria-hidden="true" /></span></div></article>
          <article className="campaign-card campaign-card-private"><div className="campaign-card-top"><span className="mono">02 / SELECTED ACCESS</span><span className="campaign-tag">PRIVATE</span></div><div className="campaign-card-copy"><h3>PRIVATE CAMPAIGNS</h3><p>Exclusive campaigns with selected creators and qualified clippers.</p></div><div className="campaign-card-bottom"><ButtonLink href={links.discord}>JOIN OUR DISCORD</ButtonLink><span className="mono">VIA DISCORD <ArrowUpRight size={13} aria-hidden="true" /></span></div></article>
        </div>
        <div className="announcement-strip reveal"><p><span>NETWORK NOTICE</span><strong>NEW CAMPAIGNS DROP REGULARLY. KEEP AN EYE ON DISCORD ANNOUNCEMENTS!</strong></p><a href={links.discord} target="_blank" rel="noopener noreferrer" aria-label="Open Discord campaign announcements"><ArrowUpRight size={23} strokeWidth={1.5} /></a></div>
        <p className="campaign-disclaimer">Campaign availability, eligibility, and payout guidelines are published in the official Discord channels. Private campaign details stay private.</p>
      </div>
    </section>
  );
}
