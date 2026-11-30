import { links } from '../data/content';
import { ButtonLink, SectionLabel, TextLink } from './ui';

const steps = [
  { number: '01', title: 'CONNECT', description: 'Join the official ClipBlox Discord server.' },
  { number: '02', title: 'SUBMIT AN INQUIRY', description: 'Navigate to the ticket or support section and open a business inquiry.' },
  { number: '03', title: 'SHARE YOUR OBJECTIVE', description: 'Introduce your brand and explain the campaign or partnership you’re interested in.' },
  { number: '04', title: 'REVIEW', description: 'Our team will review your inquiry and discuss the next steps.' },
];

export function Brands() {
  return (
    <section id="brands" className="section-space brands-section" aria-labelledby="brands-title">
      <div className="site-container">
        <div className="brands-shell reveal">
          <div className="brands-copy"><SectionLabel number="06">BUSINESS PARTNERSHIPS</SectionLabel><h2 id="brands-title"><span className="brands-title-first">HAVE A ROBLOX <span className="brands-title-question">BRAND?</span></span><span className="text-red">LET’S WORK<br />TOGETHER.</span></h2><p>Looking to promote your Roblox game, product, or brand through short-form content? ClipBlox can help connect your brand with creators and clippers who understand the Roblox community.</p><div className="brands-actions"><ButtonLink href={links.discord}>START A BUSINESS INQUIRY</ButtonLink><a className="brands-email" href={links.email}><span className="mono">EMAIL OUR TEAM</span><span>{links.emailAddress}</span></a></div></div>
          <div className="brands-process"><p className="mono process-label">HOW TO WORK WITH US</p><ol>{steps.map((step) => <li key={step.number}><span className="process-number mono">{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol><span className="process-note mono">A CLEAR PROCESS. A SHARED OBJECTIVE.</span></div>
          <div className="brands-portfolio-link"><span>Looking for the full agency picture?</span><TextLink href={links.business}>VIEW OUR BUSINESS PORTFOLIO</TextLink></div>
        </div>
      </div>
    </section>
  );
}
