import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs, links } from '../data/content';
import { SectionLabel, TextLink } from './ui';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="section-space faq-section" aria-labelledby="faq-title">
      <div className="site-container faq-layout">
        <div className="faq-heading reveal"><SectionLabel number="07">FREQUENTLY ASKED QUESTIONS</SectionLabel><h2 id="faq-title" className="section-title">QUESTIONS?<br />WE’VE GOT<br /><span className="text-secondary">ANSWERS.</span></h2><div className="faq-contact"><p>Still have something on your mind?</p><TextLink href={links.discord}>TALK TO THE TEAM</TextLink></div></div>
        <div className="faq-list reveal">{faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}><h3><button type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`} onClick={() => setOpenIndex(isOpen ? null : index)}><span className="faq-number mono">0{index + 1}</span><span>{faq.question}</span><Plus size={19} strokeWidth={1.4} aria-hidden="true" /></button></h3><div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!isOpen}><div><p>{faq.answer}</p></div></div></article>;
        })}</div>
      </div>
    </section>
  );
}
