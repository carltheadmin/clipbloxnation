import { links, networkMembers } from '../data/content';
import { ButtonLink } from './ui';

function WorkflowDiagram() {
  return (
    <div className="workflow-wrap">
      <div className="workflow-panel">
        <div className="workflow-header"><span>THE CLIPBLOX SYSTEM</span><span className="workflow-system-id">CBX — 001</span></div>
        <div className="workflow-body">
          <div className="workflow-node source-node">
            <div className="node-eyebrow"><span className="node-number">01</span><span>// CONTENT SOURCE</span></div>
            <h2>Brand assets & original content</h2>
            <p>The right moment starts here.</p>
          </div>
          <div className="workflow-connector" aria-hidden="true"><span className="connector-line" /><span className="connector-pulse" /><span className="connector-label">CONTENT IN</span></div>
          <div className="workflow-node network-node">
            <div className="node-eyebrow"><span className="node-number">02</span><span>// CLIPBLOX NETWORK</span><span className="network-node-indicator" aria-hidden="true" /></div>
            <h2>Creator coordination.<br />Content production.</h2>
            <div className="network-stages"><span>COORDINATE</span><span>CREATE</span><span>DISTRIBUTE</span></div>
          </div>
          <div className="workflow-connector connector-split" aria-hidden="true"><span className="connector-line" /><span className="connector-pulse" /><span className="connector-branch" /><span className="connector-outlets" /></div>
          <div className="workflow-node distribution-node">
            <div className="node-eyebrow"><span className="node-number">03</span><span>// DISTRIBUTION CHANNELS</span></div>
            <div className="distribution-channels"><div><strong>TikTok</strong><span>SHORT-FORM</span></div><div><strong>Reels</strong><span>INSTAGRAM</span></div><div><strong>Shorts</strong><span>YOUTUBE</span></div></div>
          </div>
        </div>
        <div className="workflow-footer"><span>ONE NETWORK. EVERY SCROLL.</span><span className="mono">9:16 / ∞</span></div>
      </div>
      <div className="workflow-caption"><span>FIG. 01 — THE CONTENT WORKFLOW</span><span>CREATOR-POWERED</span></div>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section id="home" className="hero-section architectural-grid" aria-labelledby="hero-title">
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="accent-rule" />ROBLOX CLIPPING NETWORK</p>
            <h1 id="hero-title">WE TURN<br />ROBLOX <span className="hero-content-word">CONTENT</span>{' '}INTO <span className="hero-views">VIEWS.</span></h1>
            <div className="hero-description"><p>ClipBlox is a Roblox-focused clipping network connecting creators, clippers, and brands through short-form content.</p><p>We help transform content into engaging short-form videos while creating opportunities for creators and clippers within the Roblox community.</p></div>
            <div className="hero-actions"><ButtonLink href={links.discord}>JOIN CLIPBLOX</ButtonLink><ButtonLink href={links.whop} variant="secondary">EXPLORE OUR WHOP</ButtonLink></div>
            <p className="hero-footnote">FOR CREATORS. FOR CLIPPERS. FOR WHAT’S NEXT.</p>
          </div>
          <WorkflowDiagram />
        </div>
      </section>
      <div className="network-strip">
        <dl className="site-container network-strip-inner">
          <div><dt>NETWORK</dt><dd><strong>{networkMembers}</strong><span>Members</span></dd></div>
          <div><dt>CONTENT FORMAT</dt><dd>Clipping & Creator UGC</dd></div>
          <div><dt>DISTRIBUTION</dt><dd>TikTok <span className="strip-dot">·</span> Reels <span className="strip-dot">·</span> Shorts</dd></div>
        </dl>
      </div>
    </>
  );
}
