import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Search, X } from 'lucide-react';
import { allLessons, categories, type Lesson } from '../data/tutorials';
import { LessonModal } from './LessonModal';
import { SectionLabel } from './ui';

const STORAGE_KEY = 'clipblox-learning-progress-v1';
function readProgress(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? [...new Set(saved.filter((id): id is string => typeof id === 'string' && allLessons.some((lesson) => lesson.id === id)))] : [];
  } catch { return []; }
}

export function LearningCenter() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [query, setQuery] = useState('');
  const [completed, setCompleted] = useState<string[]>(readProgress);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const category = categories.find((item) => item.id === activeCategory) ?? categories[0];
  const searching = query.trim().length > 0;
  const visibleLessons = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized ? allLessons.filter((lesson) => `${lesson.title} ${lesson.description} ${lesson.introduction}`.toLowerCase().includes(normalized)) : (categories.find((item) => item.id === activeCategory) ?? categories[0]).lessons;
  }, [activeCategory, query]);
  const selectedLesson: Lesson | null = allLessons.find((lesson) => lesson.id === selectedId) ?? null;
  const selectedCategory = categories.find((item) => item.lessons.some((lesson) => lesson.id === selectedId)) ?? category;

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(completed)); } catch { /* Lessons remain usable when storage is unavailable. */ }
  }, [completed]);

  const toggleComplete = (id: string) => setCompleted((previous) => previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]);
  const chooseCategory = (id: string) => { setActiveCategory(id); setQuery(''); };

  return (
    <section id="tutorials" className="section-space learning-section" aria-labelledby="learning-title">
      <div className="site-container">
        <div className="section-heading-row reveal"><div><SectionLabel number="03">LEARNING CENTER</SectionLabel><h2 id="learning-title" className="section-title">NEW TO CLIPPING?<br /><span className="text-red">START HERE.</span></h2></div><div className="section-intro"><p>Learn the fundamentals of clipping, create engaging short-form content, and understand how to participate in ClipBlox campaigns.</p><span className="learning-heading-meta mono">20 LESSONS. 4 CHAPTERS. YOUR OWN PACE.</span></div></div>
        <div className="learning-dashboard reveal">
          <div className="learning-toolbar"><span className="mono">THE LEARNING PATH</span><div className="learning-progress"><span className="mono" aria-live="polite">{String(completed.length).padStart(2, '0')} / 20 COMPLETE</span><div className="progress-track" role="progressbar" aria-label="Completed tutorials" aria-valuenow={completed.length} aria-valuemin={0} aria-valuemax={20}><span style={{ width: `${completed.length / allLessons.length * 100}%` }} /></div>{completed.length === allLessons.length && <Check size={15} role="img" aria-label="All tutorials completed" />}</div></div>
          <div className="learning-layout">
            <aside className="learning-sidebar" aria-label="Tutorial categories"><p className="mono sidebar-label">CHOOSE A CHAPTER</p><div className="category-list">{categories.map((item) => {
              const count = item.lessons.filter((lesson) => completed.includes(lesson.id)).length;
              return <button type="button" key={item.id} className={`category-button ${activeCategory === item.id && !searching ? 'is-active' : ''}`} onClick={() => chooseCategory(item.id)} aria-pressed={activeCategory === item.id && !searching}><span className="category-number mono">{item.number}</span><span className="category-button-copy"><strong>{item.shortTitle}</strong><span>{count === item.lessons.length ? 'CHAPTER COMPLETE' : `${item.lessons.length} LESSONS`}</span></span>{count === item.lessons.length ? <Check size={15} aria-hidden="true" /> : <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />}</button>;
            })}</div><div className="learning-sidebar-note"><span className="mono">A LITTLE BETTER, EVERY CLIP.</span><p>Start with the basics.<br />Build something worth watching.</p><span className="progress-storage-note">Progress is saved in this browser when local storage is available.</span></div></aside>
            <div className="lesson-area">
              <div className="lesson-area-header"><div><p className="mono lesson-category-label">{searching ? 'SEARCH THE LEARNING CENTER' : `CATEGORY ${category.number}`}</p><h3>{searching ? `${visibleLessons.length} ${visibleLessons.length === 1 ? 'lesson' : 'lessons'} found` : category.title}</h3></div><div className="lesson-search"><Search size={16} strokeWidth={1.5} aria-hidden="true" /><label className="sr-only" htmlFor="lesson-search">Search all tutorials</label><input id="lesson-search" type="search" placeholder="Find a lesson..." value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" />{query && <button type="button" aria-label="Clear lesson search" onClick={() => setQuery('')}><X size={14} /></button>}</div></div>
              <p className="category-description">{searching ? `Showing results across all four chapters for “${query.trim()}”.` : category.description}</p>
              {visibleLessons.length > 0 ? <div className="lesson-grid">{visibleLessons.map((lesson) => {
                const isComplete = completed.includes(lesson.id);
                return <article className={`lesson-card ${isComplete ? 'lesson-card-complete' : ''}`} key={lesson.id}><div className="lesson-card-meta"><span className="mono">LESSON {lesson.number}</span>{isComplete && <span className="lesson-complete-label"><Check size={12} aria-hidden="true" />COMPLETE</span>}</div><h4>{lesson.title}</h4><p>{lesson.description}</p><button type="button" className="lesson-start" onClick={() => setSelectedId(lesson.id)} aria-label={`${isComplete ? 'View lesson' : 'Start tutorial'}: ${lesson.title}`}><span>{isComplete ? 'VIEW LESSON' : 'START TUTORIAL'}</span><ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" /></button></article>;
              })}</div> : <div className="search-empty" role="status"><span className="mono">NO LESSONS FOUND</span><h4>Try a different keyword.</h4><p>Search for topics like captions, Discord, hooks, or analytics.</p><button type="button" className="button button-secondary" onClick={() => setQuery('')}>CLEAR SEARCH<ArrowRight size={15} aria-hidden="true" /></button></div>}
            </div>
          </div>
          <div className="learning-bottom"><span className="mono">KNOW THE BASICS. MAKE YOUR NEXT MOVE.</span><a href="#campaigns">EXPLORE CAMPAIGN OPPORTUNITIES<ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" /></a></div>
        </div>
      </div>
      <LessonModal lesson={selectedLesson} category={selectedCategory} completed={completed} onClose={() => setSelectedId(null)} onSelect={setSelectedId} onToggleComplete={toggleComplete} />
    </section>
  );
}
