import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { links, portfolioFilters, projects, type Project } from '../data/content';
import { ButtonLink, SectionLabel, TextLink } from './ui';

function ProjectCard({ project }: { project: Project }) {
  const url = project.videoUrl ?? project.caseStudyUrl;
  return (
    <article className="project-card">
      <a href={url} target="_blank" rel="noopener noreferrer" className={`project-cover project-cover-${project.cover}`}>
        <span className="sr-only">View {project.brand} {project.videoUrl ? 'video' : 'public case study'}</span>
        {project.thumbnail ? <img src={project.thumbnail} alt="" loading="lazy" width="640" height="360" /> : <div aria-hidden="true" className={`project-art project-art-${project.cover} architectural-grid`}><div className="project-art-top"><span>CLIPBLOX / CAMPAIGN RECORD {project.number}</span><span>PUBLIC CASE STUDY</span></div><div className="project-art-type"><span className="project-brand-display">{project.cover === 'nilo' ? 'NILO.IO' : 'REVIX'}</span><span className="project-art-tagline">{project.cover === 'nilo' ? 'CLIP & EARN.' : 'BEHIND THE CLIPS.'}</span></div><div className="project-art-bottom"><span>CREATOR-LED. COMMUNITY-POWERED.</span><ArrowUpRight size={32} strokeWidth={1.2} aria-hidden="true" /></div></div>}
        <span aria-hidden="true" className="project-cover-label">{project.videoUrl ? 'WATCH THE CLIP' : 'EXPLORE THE CAMPAIGN'}<ArrowUpRight size={13} aria-hidden="true" /></span>
      </a>
      <div className="project-info"><div className="project-meta mono"><span>{project.number} / {project.brand.toUpperCase()}</span><span>CAMPAIGN RECORD</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-platforms">{project.platforms.map((platform) => <span key={platform}>{platform}</span>)}</div><div className="project-info-bottom"><TextLink href={url}>{project.videoUrl ? 'WATCH VIDEO' : 'VIEW CASE STUDY'}</TextLink><ArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true" /></div></div>
    </article>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState('all');
  const visibleProjects = filter === 'all' ? projects : projects.filter((project) => project.categories.includes(filter as Project['categories'][number]));
  return (
    <section id="portfolio" className="section-space portfolio-section" aria-labelledby="portfolio-title">
      <div className="site-container">
        <div className="section-heading-row reveal"><div><SectionLabel number="05">SELECTED WORK</SectionLabel><h2 id="portfolio-title" className="section-title">CONTENT THAT MOVES<br /><span className="text-secondary">BEYOND THE FEED.</span></h2></div><p className="section-intro">A look at the work behind the network. Explore public campaign records and the creator-led approach behind ClipBlox.</p></div>
        <div className="portfolio-toolbar reveal"><div className="portfolio-filters" role="group" aria-label="Filter selected work">{portfolioFilters.map((item) => {
          const count = item.id === 'all' ? projects.length : projects.filter((project) => project.categories.includes(item.id as Project['categories'][number])).length;
          return <button type="button" key={item.id} className={filter === item.id ? 'is-active' : ''} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>{item.label}<span>{String(count).padStart(2, '0')}</span></button>;
        })}</div><span className="portfolio-count mono">{String(visibleProjects.length).padStart(2, '0')} PUBLIC RECORDS</span></div>
        {visibleProjects.length > 0 ? <div className="portfolio-grid reveal" aria-live="polite">{visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div> : <div className="portfolio-empty" role="status"><span className="mono">THE CREATOR CLIP ARCHIVE</span><h3>THE NEXT CLIP COULD BE YOURS.</h3><p>No creator clips have been added to this showcase yet. Published work will appear here once it is approved for public display.</p><ButtonLink href={links.discord} variant="secondary">JOIN THE CREATOR NETWORK</ButtonLink></div>}
        <div className="portfolio-invite reveal"><div><span className="mono">OPEN TO THE NEXT POSSIBILITY</span><h3>YOUR WORK. OUR NEXT CHAPTER.</h3></div><div><p>Have a clip to share? Submit your published work through the official campaign channel.</p><TextLink href={links.discord}>SUBMIT YOUR WORK</TextLink></div></div>
        <p className="portfolio-source">Public case studies are sourced from the <a href={links.business} target="_blank" rel="noopener noreferrer">ClipBlox Business Portfolio <ArrowUpRight size={12} aria-hidden="true" /></a>. Cover artwork is editorial; no unpublished campaign details are displayed.</p>
      </div>
    </section>
  );
}
