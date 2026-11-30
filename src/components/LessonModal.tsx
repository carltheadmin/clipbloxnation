import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { links } from '../data/content';
import { allLessons, type LessonCategory, type Lesson } from '../data/tutorials';
import { ButtonLink } from './ui';

type Props = {
  lesson: Lesson | null;
  category: LessonCategory;
  completed: string[];
  onClose: () => void;
  onSelect: (id: string) => void;
  onToggleComplete: (id: string) => void;
};

export function LessonModal({ lesson, category, completed, onClose, onSelect, onToggleComplete }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isOpen = lesson !== null;
  const index = lesson ? allLessons.findIndex((item) => item.id === lesson.id) : -1;
  const isComplete = lesson ? completed.includes(lesson.id) : false;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    titleRef.current?.focus({ preventScroll: true });
  }, [lesson?.id, isOpen]);

  if (!lesson) return null;

  const finishLesson = () => {
    if (!isComplete) onToggleComplete(lesson.id);
    if (index < allLessons.length - 1) onSelect(allLessons[index + 1].id);
    else onClose();
  };

  return (
    <dialog ref={dialogRef} className="lesson-dialog" aria-labelledby="lesson-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="lesson-dialog-inner">
        <div className="lesson-dialog-header"><span className="mono"><span className="text-red">{lesson.number}</span> / {category.shortTitle.toUpperCase()}</span><button type="button" className="icon-button" onClick={onClose} aria-label="Close tutorial"><X size={21} strokeWidth={1.5} /></button></div>
        <article className="lesson-content">
          <p className="eyebrow">CLIPBLOX LEARNING CENTER</p>
          <h2 id="lesson-title" ref={titleRef} tabIndex={-1}>{lesson.title}</h2>
          <p className="lesson-introduction">{lesson.introduction}</p>
          <ol className="lesson-steps">{lesson.steps.map((step, stepIndex) => <li key={step.title}><span className="lesson-step-number mono">0{stepIndex + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
          <aside className="lesson-takeaway"><span className="mono">KEEP THIS IN MIND</span><p>{lesson.takeaway}</p></aside>
          <div className="lesson-help"><p>Need campaign-specific guidance?</p><ButtonLink href={links.discord} variant="text">ASK IN OUR DISCORD</ButtonLink></div>
          <div className="lesson-completion-row"><button className={`complete-toggle ${isComplete ? 'is-complete' : ''}`} type="button" aria-pressed={isComplete} onClick={() => onToggleComplete(lesson.id)}><span className="completion-checkbox">{isComplete && <Check size={13} strokeWidth={2} aria-hidden="true" />}</span>{isComplete ? 'Lesson completed' : 'Mark as complete'}</button><button type="button" className="button button-primary" onClick={finishLesson}><span>{index === allLessons.length - 1 ? 'FINISH LEARNING PATH' : 'COMPLETE & NEXT LESSON'}</span><ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" /></button></div>
          <p className="lesson-progress-note" role="status">{isComplete ? 'Progress updated. Your completed lessons are saved in this browser.' : 'Take your time. You can return to this lesson whenever you need.'}</p>
        </article>
        <div className="lesson-dialog-bottom"><button type="button" disabled={index === 0} onClick={() => onSelect(allLessons[index - 1].id)} className="lesson-pagination"><ArrowLeft size={15} aria-hidden="true" />PREVIOUS LESSON</button><span className="mono">{String(index + 1).padStart(2, '0')} / {allLessons.length}</span><button type="button" disabled={index === allLessons.length - 1} onClick={() => onSelect(allLessons[index + 1].id)} className="lesson-pagination">NEXT LESSON<ArrowRight size={15} aria-hidden="true" /></button></div>
      </div>
    </dialog>
  );
}
