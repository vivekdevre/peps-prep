import { useEffect, useRef, useState } from 'react'
import { Activity, ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronRight, CircleHelp, Headphones, LockKeyhole, Menu, Pause, Play, RotateCcw, ShieldCheck, Sparkles, Stethoscope, Volume2 } from 'lucide-react'
import { audioAsset, questions, sources, topics, type QuizQuestion, type Topic } from './content/chapter01'
import { deepDives } from './content/chapter01DeepDive'

type Tab = 'overview' | 'guide' | 'quiz'
const navItems: { id: Tab; label: string; icon: typeof BookOpen }[] = [
  { id: 'overview', label: 'Chapter overview', icon: BookOpen },
  { id: 'guide', label: 'Visual guide', icon: Activity },
  { id: 'quiz', label: 'Knowledge check', icon: CircleHelp },
]
const slides = topics.flatMap(topic => topic.subtopics.map((subtopic, index) => ({ topic, subtopic, index })))
const quizStorageKey = 'peps-prep:chapter-01:quiz:v2'
type SavedQuiz = { index: number; selected: number | null; checked: boolean; answers: boolean[] }
const loadQuiz = (): SavedQuiz => {
  try {
    const saved = sessionStorage.getItem(quizStorageKey)
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<SavedQuiz>
      if (Number.isInteger(parsed.index) && Array.isArray(parsed.answers) && parsed.answers.every(value => typeof value === 'boolean')) {
        return { index: Math.max(0, Math.min(questions.length, parsed.index!)), selected: typeof parsed.selected === 'number' ? parsed.selected : null, checked: parsed.checked === true, answers: parsed.answers.slice(0, questions.length) }
      }
    }
  } catch { /* Start a fresh session when stored progress is invalid. */ }
  return { index: 0, selected: null, checked: false, answers: [] }
}

export default function App() {
  const [tab, setTab] = useState<Tab>('overview')
  const [slideIndex, setSlideIndex] = useState(0)
  const [quiz, setQuiz] = useState<SavedQuiz>(loadQuiz)
  const { index: questionIndex, selected, checked, answers } = quiz
  const [menuOpen, setMenuOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [deepDiveTopicId, setDeepDiveTopicId] = useState<string | null>(null)
  useEffect(() => { sessionStorage.setItem(quizStorageKey, JSON.stringify(quiz)) }, [quiz])
  const openGuide = (topicNumber: number, subtopicIndex = 0) => {
    setSlideIndex((topicNumber - 1) * 2 + subtopicIndex)
    setTab('guide')
    setMenuOpen(false)
  }
  const chooseTab = (id: Tab) => { setTab(id); setMenuOpen(false) }
  const advanceQuestion = () => {
    if (selected === null) return
    const nextAnswers = [...answers, selected === questions[questionIndex].correctIndex]
    setQuiz({ index: questionIndex + 1, selected: null, checked: false, answers: nextAnswers })
  }
  const restartQuiz = () => { const fresh = { index: 0, selected: null, checked: false, answers: [] }; setQuiz(fresh); sessionStorage.setItem(quizStorageKey, JSON.stringify(fresh)); setDeepDiveTopicId(null) }
  const topicStatuses = Object.fromEntries(topics.map(topic => {
    const answered = questions.map((question, index) => ({ question, correct: answers[index] })).filter(item => item.question.topicId === topic.id && item.correct !== undefined)
    if (answered.length < 2) return [topic.id, { status: 'unseen', label: answered.length === 1 ? 'In progress' : 'Not checked' }]
    const correctCount = answered.filter(item => item.correct).length
    return [topic.id, { status: correctCount === 2 ? 'strong' : correctCount === 1 ? 'partial' : 'review', label: `${correctCount} of 2 correct` }]
  }))

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
      <a className="brand" href="#chapter" onClick={event => { event.preventDefault(); chooseTab('overview') }}>
        <span className="brand-mark"><Stethoscope size={19}/></span>
        <span>peps<span className="brand-light">prep</span><small>YOUR CLINICAL EDGE</small></span>
      </a>
      <div className="side-label">YOUR STUDY ROOM</div>
      <div className="course-card">
        <div className="course-art"><span>01</span><div className="course-orbit orbit-one"/><div className="course-orbit orbit-two"/><div className="eye-shape"/></div>
        <div className="course-copy"><span className="chapter-tag">FREE CHAPTER</span><strong>Exam orientation</strong><small>Chapter 01 · 8 topics</small></div>
      </div>
      <div className="side-label section-label">CHAPTER CONTENT</div>
      <nav className="side-nav" aria-label="Chapter content">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => chooseTab(item.id)} className={tab === item.id ? 'side-link active' : 'side-link'} aria-current={tab === item.id ? 'page' : undefined}><Icon size={17}/><span>{item.label}</span>{item.id === 'guide' ? <span className="nav-count">16</span> : item.id === 'quiz' ? <span className="nav-count">16</span> : null}</button> })}</nav>
      <div className="sidebar-bottom">
        <div className="edition-note"><ShieldCheck size={15}/><span>Content follows the supplied Chapter 1 source.</span></div>
        <button className="sign-in" type="button" disabled aria-disabled="true"><span className="avatar"><LockKeyhole size={14}/></span><span><strong>Sign in</strong><small>Coming in a future release</small></span><ChevronRight size={15}/></button>
      </div>
    </aside>
    {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)}/>}

    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={20}/></button>
        <div className="breadcrumb">My learning <ChevronRight size={14}/> <span>Chapter 01</span></div>
        <div className="top-actions"><span className="edition-pill"><span/> FREE PREVIEW</span><button className="header-signin" type="button" disabled><span className="avatar"><LockKeyhole size={13}/></span> Sign in</button></div>
      </header>

      <div className="content-wrap">
        <div className="chapter-heading">
          <div className="chapter-kicker"><span>CHAPTER 01</span><i/> EXAM ORIENTATION</div>
          <h1>{tab === 'overview' ? 'Know the exam. Own the room.' : tab === 'guide' ? deepDiveTopicId ? 'Dive deep into Chapter 1.' : 'The chapter, in 16 focused slides.' : questionIndex < questions.length ? 'Check what you know.' : 'Your chapter check-in.'}</h1>
          <p>{tab === 'overview' ? 'Eight topics from the supplied chapter, with source links at every step.' : tab === 'guide' ? deepDiveTopicId ? 'Detailed reading notes based on the supplied chapter.' : 'Two subtopics per topic, grounded in the chapter and its cited materials.' : questionIndex < questions.length ? 'Your answers stay in this browser tab session.' : 'Review your results by chapter topic.'}</p>
        </div>
        <div className="tab-row" role="tablist" aria-label="Chapter study formats">{navItems.map(item => { const Icon = item.icon; return <button role="tab" aria-selected={tab === item.id} key={item.id} className={tab === item.id ? 'tab active-tab' : 'tab'} onClick={() => chooseTab(item.id)}><Icon size={16}/>{item.label}</button> })}</div>

        {tab === 'overview' && <Overview onOpenGuide={openGuide} playing={playing} setPlaying={setPlaying}/>}
        {tab === 'guide' && <VisualGuide slideIndex={slideIndex} setSlideIndex={setSlideIndex} deepDiveTopicId={deepDiveTopicId} setDeepDiveTopicId={setDeepDiveTopicId} topicStatuses={topicStatuses}/>}
        {tab === 'quiz' && <Quiz index={questionIndex} selected={selected} setSelected={value => setQuiz(current => ({ ...current, selected: value }))} checked={checked} setChecked={value => setQuiz(current => ({ ...current, checked: value }))} answers={answers} onNext={advanceQuestion} onRestart={restartQuiz} onOpenGuide={openGuide}/ >}
      </div>
      <footer className="page-footer"><span>PEPS PREP <i/> CHAPTER 01</span><span>Study source: supplied Chapter 1, current as of Aug 2026–May 2027.</span></footer>
    </main>
  </div>
}

function SourceLinks({ ids, locator, compact = false }: { ids: string[]; locator: string; compact?: boolean }) {
  return <div className={compact ? 'source-block source-compact' : 'source-block'}>
    <div className="source-locator"><BookOpen size={13}/> <span>Chapter 1 · {locator}</span></div>
    <div className="source-links"><span>Official sources cited in the chapter:</span>{ids.map(id => <a key={id} href={sources[id].url} target="_blank" rel="noreferrer">{sources[id].title}<ArrowDown size={11}/></a>)}</div>
  </div>
}

function Overview({ onOpenGuide, playing, setPlaying }: { onOpenGuide: (topicNumber: number, subtopicIndex?: number) => void; playing: boolean; setPlaying: (playing: boolean) => void }) {
  return <>
    <section className="hero-card">
      <div className="hero-copy"><span className="hero-eyebrow"><span className="live-dot"/> FREE CHAPTER / SOURCE-GROUNDED</span><h2>Prepare for the<br/><em>person,</em> not just the procedure.</h2><p>Chapter 1’s exam format, blueprint, encounters, skills, safety, results, and preparation—organized into eight topics with the chapter’s cited sources.</p><button className="primary-button" onClick={() => onOpenGuide(1)}>Explore the visual guide <ArrowRight size={16}/></button><div className="hero-meta"><span><BookOpen size={14}/> 8 topics</span><i/><span><Activity size={14}/> 16 visual slides</span><i/><span><CircleHelp size={14}/> 16 questions</span></div></div>
      <div className="hero-visual"><div className="visual-caption">CHAPTER MAP <span>01 / 08 TOPICS</span></div><div className="topic-map"><div className="map-ring map-ring-one"/><div className="map-ring map-ring-two"/><div className="map-center"><span>PEPS</span><small>CHAPTER 01</small></div>{topics.map((topic, index) => <button key={topic.id} className={`map-node map-node-${index + 1}`} onClick={() => onOpenGuide(topic.number)} aria-label={`Open topic ${topic.number}: ${topic.title}`}>{String(topic.number).padStart(2, '0')}</button>)}</div><div className="visual-footer"><span>FORMAT / CLINICAL PRACTICE / PREPARATION</span><span>8 × 2</span></div></div>
    </section>

    <AudioLesson playing={playing} setPlaying={setPlaying}/>

    <section className="section-intro"><div><span className="eyebrow">EIGHT TOPICS FROM CHAPTER 1</span><h2>Follow the chapter, topic by topic.</h2></div><span className="source-note">Each topic links back to the book section and source material.</span></section>
    <div className="topic-grid">{topics.map(topic => <TopicCard key={topic.id} topic={topic} onOpenGuide={onOpenGuide}/>)}</div>
    <div className="edition-disclaimer"><ShieldCheck size={17}/><p><strong>Independent study resource.</strong> PEPS Prep is not affiliated with or endorsed by NBEO. Chapter 1 states its exam details are current for the August 2026 to May 2027 administration. Confirm current information with the linked NBEO materials before using it for registration or exam-day planning.</p></div>
  </>
}

function TopicCard({ topic, onOpenGuide }: { topic: Topic; onOpenGuide: (topicNumber: number, subtopicIndex?: number) => void }) {
  return <article className="topic-card">
    <div className="topic-card-head"><span className="topic-number">{String(topic.number).padStart(2, '0')}</span><span className="eyebrow">TOPIC {String(topic.number).padStart(2, '0')} / 08</span><ChevronRight size={16}/></div>
    <h3>{topic.title}</h3>
    <div className="subtopic-list">{topic.subtopics.map((subtopic, index) => <button key={subtopic.title} className="subtopic-item" onClick={() => onOpenGuide(topic.number, index)}><span>{String(index + 1).padStart(2, '0')}</span><span><strong>{subtopic.title}</strong><small>{subtopic.summary}</small></span><ArrowRight size={14}/></button>)}</div>
    <SourceLinks ids={topic.sourceIds} locator={topic.locator} compact/>
  </article>
}

function AudioLesson({ playing, setPlaying }: { playing: boolean; setPlaying: (playing: boolean) => void }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [position, setPosition] = useState(() => Number(window.sessionStorage.getItem('peps-prep:chapter-01-audio-position') || 0))
  const [duration, setDuration] = useState(0)
  const [rate, setRate] = useState(1)
  useEffect(() => () => { audio.current?.pause(); setPlaying(false) }, [setPlaying])
  const format = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`
  const toggle = async () => {
    if (!audio.current) return
    if (audio.current.paused) { try { await audio.current.play(); setPlaying(true) } catch { setPlaying(false) } }
    else { audio.current.pause(); setPlaying(false) }
  }
  const changeRate = () => { const next = rate >= 2 ? 0.75 : rate + 0.25; setRate(next); if (audio.current) audio.current.playbackRate = next }
  return <section className="audio-panel" aria-label="Chapter audio lesson">
    <div className="audio-panel-heading"><span className="audio-icon"><Headphones size={17}/></span><div><span className="eyebrow">LISTEN TO CHAPTER 01</span><strong>Prefer to listen? The chapter audio is here.</strong></div><span className="audio-estimate">NARRATED CHAPTER</span></div>
    <div className="audio-player-row"><button className="play-button" aria-label={playing ? 'Pause chapter audio' : 'Play chapter audio'} onClick={toggle}>{playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}</button><div className="audio-timeline"><div className="player-time"><span>{format(position)}</span><span>{format(duration)}</span></div><input aria-label="Audio position" type="range" min="0" max={duration || 1} value={Math.min(position, duration || 1)} onChange={event => { const value = Number(event.target.value); setPosition(value); if (audio.current) audio.current.currentTime = value }}/></div><button className="speed-button" onClick={changeRate} aria-label={`Playback speed ${rate} times`}>{rate}×</button><Volume2 className="volume-icon" size={16}/></div>
    <audio ref={audio} preload="metadata" src={`${import.meta.env.BASE_URL}${audioAsset}`} onLoadedMetadata={event => { setDuration(event.currentTarget.duration); event.currentTarget.currentTime = position }} onTimeUpdate={event => { const value = event.currentTarget.currentTime; setPosition(value); window.sessionStorage.setItem('peps-prep:chapter-01-audio-position', String(value)) }} onEnded={() => setPlaying(false)}/>
  </section>
}

function VisualGuide({ slideIndex, setSlideIndex, deepDiveTopicId, setDeepDiveTopicId, topicStatuses }: { slideIndex: number; setSlideIndex: (index: number) => void; deepDiveTopicId: string | null; setDeepDiveTopicId: (id: string | null) => void; topicStatuses: Record<string, { status: string; label: string }> }) {
  const slide = slides[slideIndex]
  const move = (direction: number) => setSlideIndex(Math.max(0, Math.min(slides.length - 1, slideIndex + direction)))
  if (deepDiveTopicId) {
    const topic = topics.find(item => item.id === deepDiveTopicId) ?? slide.topic
    return <DeepDiveView topic={topic} status={topicStatuses[topic.id]} onBack={() => setDeepDiveTopicId(null)}/>
  }
  return <section className="guide-view">
    <div className="guide-toolbar"><span><span className="deck-dot"/> VISUAL GUIDE <b>·</b> 8 TOPICS <b>·</b> 2 SLIDES EACH</span><span className="guide-position">SLIDE {String(slideIndex + 1).padStart(2, '0')} / {slides.length}</span></div>
    <div className="guide-slide">
      <div className="slide-top"><span>TOPIC {String(slide.topic.number).padStart(2, '0')} / 08 <i/> {slide.topic.title.toUpperCase()}</span><span className={`guide-topic-status ${topicStatuses[slide.topic.id]?.status ?? 'unseen'}`}><span className="key-dot"/>{topicStatuses[slide.topic.id]?.label ?? 'Not checked'}</span></div>
      <div className="slide-body">
        <div className="slide-copy"><div className="slide-number">{String(slide.topic.number).padStart(2, '0')}<span> / 08</span></div><h2>{slide.subtopic.title}</h2><p className="slide-summary">{slide.subtopic.summary}</p><ul className="slide-details">{slide.subtopic.details.map(detail => <li key={detail}><span><Check size={13}/></span>{detail}</li>)}</ul><SourceLinks ids={slide.topic.sourceIds} locator={slide.topic.locator}/></div>
        <div className="slide-visual"><span className="visual-eyebrow">CHAPTER 01 / KEY FACT</span><div className="visual-graphic"><div className="visual-orbit visual-orbit-a"/><div className="visual-orbit visual-orbit-b"/><div className="visual-main-value">{slide.subtopic.visualValue}</div></div><strong className="visual-label">{slide.subtopic.visualLabel}</strong><div className="visual-facts">{slide.subtopic.visualFacts.map(fact => <div key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div><div className="visual-footnote">SUMMARY OF THE CITED CHAPTER TEXT</div></div>
      </div>
      <div className="slide-bottom"><span>CHAPTER 1 <i/> SOURCE-REFERENCED STUDY GUIDE</span><div><button aria-label="Previous slide" disabled={slideIndex === 0} onClick={() => move(-1)}><ArrowLeft size={16}/></button><span>{String(slideIndex + 1).padStart(2, '0')} <i>/</i> {slides.length}</span><button aria-label="Next slide" disabled={slideIndex === slides.length - 1} onClick={() => move(1)}><ArrowRight size={16}/></button></div></div>
    </div>
    <div className="slide-progress" aria-label={`Slide ${slideIndex + 1} of ${slides.length}`}>{slides.map((item, index) => <button key={`${item.topic.id}-${item.index}`} aria-label={`Go to slide ${index + 1}: ${item.subtopic.title}`} className={`${index === slideIndex ? 'progress-active' : ''} ${index % 2 === 0 ? 'topic-break' : ''} ${topicStatuses[item.topic.id]?.status ?? 'unseen'}`} onClick={() => setSlideIndex(index)}/>)}</div>
    <div className="guide-navigation"><button className="outline-button" disabled={slideIndex === 0} onClick={() => move(-1)}><ArrowLeft size={15}/> Previous subtopic</button><button className="dive-button" onClick={() => setDeepDiveTopicId(slide.topic.id)}><BookOpen size={14}/> Dive deep</button><button className="outline-button" disabled={slideIndex === slides.length - 1} onClick={() => move(1)}>Next subtopic <ArrowRight size={15}/></button></div>
    <div className="guide-status-legend"><span>Quiz status:</span><span><i className="key-dot green"/> 2 correct</span><span><i className="key-dot orange"/> 1 correct</span><span><i className="key-dot red"/> 0 correct</span><span><i className="key-dot neutral"/> Not completed</span></div>
  </section>
}

function DeepDiveView({ topic, status, onBack }: { topic: Topic; status: { status: string; label: string }; onBack: () => void }) {
  const deepDive = deepDives[topic.id]
  return <article className="deep-dive">
    <div className="deep-dive-top"><button className="outline-button" onClick={onBack}><ArrowLeft size={15}/> Back to visual guide</button><span className={`deep-dive-status ${status.status}`}><span className="key-dot"/>{status.label}</span></div>
    <header><span className="eyebrow">TOPIC {String(topic.number).padStart(2, '0')} / 08 · CHAPTER 1</span><h2>{topic.title}</h2><p>{deepDive.introduction}</p></header>
    {deepDive.sections.map(section => <section className="deep-dive-section" key={section.title}><h3>{section.title}</h3>{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>)}
    <SourceLinks ids={topic.sourceIds} locator={topic.locator}/>
  </article>
}

function Quiz({ index, selected, setSelected, checked, setChecked, answers, onNext, onRestart, onOpenGuide }: { index: number; selected: number | null; setSelected: (value: number | null) => void; checked: boolean; setChecked: (value: boolean) => void; answers: boolean[]; onNext: () => void; onRestart: () => void; onOpenGuide: (topicNumber: number, subtopicIndex?: number) => void }) {
  if (index >= questions.length) return <QuizResults answers={answers} onRestart={onRestart} onOpenGuide={onOpenGuide}/>
  const question: QuizQuestion = questions[index]
  const topic = topics.find(item => item.id === question.topicId)!
  const topicQuestion = questions.filter(item => item.topicId === question.topicId).findIndex(item => item.id === question.id) + 1
  const correct = question.correctIndex === selected
  return <div className="quiz-layout">
    <section className="quiz-main">
      <div className="quiz-topline"><span><span className="quiz-live"/> TOPIC {String(topic.number).padStart(2, '0')} / 08 · QUESTION {topicQuestion} / 2</span><span>{String(index + 1).padStart(2, '0')} <i>/</i> {String(questions.length).padStart(2, '0')}</span></div>
      <div className="quiz-progress">{topics.map(item => <span key={item.id} className={item.id === topic.id ? 'current' : questions.findIndex(q => q.topicId === item.id) < index ? 'done' : ''}/>)}</div>
      <div className="question-meta">{topic.title.toUpperCase()} <span>·</span> CHAPTER 1</div><h2 className="question-title">{question.stem}</h2>
      <div className="answer-list">{question.options.map((option, optionIndex) => <button key={option} disabled={checked} onClick={() => setSelected(optionIndex)} className={`answer-option ${selected === optionIndex ? 'chosen' : ''} ${checked && optionIndex === question.correctIndex ? 'answer-correct' : ''} ${checked && selected === optionIndex && !correct ? 'answer-wrong' : ''}`}><span className="answer-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>{checked && optionIndex === question.correctIndex && <Check size={17}/>}</button>)}</div>
      {checked && <div className={correct ? 'explanation correct-explanation' : 'explanation'}><strong>{correct ? 'That’s right.' : 'Review this point.'}<span>{correct ? 'Correct' : 'Correct answer: ' + question.options[question.correctIndex]}</span></strong><p>{question.explanation}</p><SourceLinks ids={question.sourceIds} locator={topic.locator} compact/></div>}
      <button className="primary-button quiz-submit" disabled={selected === null && !checked} onClick={() => checked ? onNext() : setChecked(true)}>{checked ? index === questions.length - 1 ? 'See topic results' : 'Next question' : 'Check answer'} <ArrowRight size={16}/></button>
    </section>
    <aside className="quiz-aside"><div className="aside-icon"><CircleHelp size={19}/></div><span className="eyebrow">A SOURCE-BASED CHECK</span><h3>Sixteen questions.<br/>Eight topics.</h3><p>Two questions cover each topic in the Chapter 1 overview. Each answer includes an explanation and source locator.</p><div className="aside-fact"><span>01</span><div><strong>Two per topic</strong><small>Format through preparation</small></div></div><div className="aside-fact"><span>02</span><div><strong>See what to revisit</strong><small>Topic results after question 16</small></div></div><div className="aside-note"><Sparkles size={15}/> Read each prompt, then check the explanation.</div></aside>
  </div>
}

function QuizResults({ answers, onRestart, onOpenGuide }: { answers: boolean[]; onRestart: () => void; onOpenGuide: (topicNumber: number, subtopicIndex?: number) => void }) {
  const totalCorrect = answers.filter(Boolean).length
  const results = topics.map(topic => {
    const topicQuestions = questions.map((question, index) => ({ question, correct: answers[index] })).filter(item => item.question.topicId === topic.id)
    const count = topicQuestions.filter(item => item.correct).length
    const status = count === 2 ? 'strong' : count === 1 ? 'partial' : 'review'
    return { topic, count, status }
  })
  return <div className="results-layout"><section className="results-main"><div className="result-heading"><div className="result-icon"><CheckCircle2 size={27}/></div><span className="eyebrow">CHAPTER 01 / COMPLETE</span><h2>Your results, by topic.</h2><p>You answered <strong>{totalCorrect} of {questions.length}</strong> questions correctly. Each topic has two questions.</p><div className="overall-score"><strong>{Math.round(totalCorrect / questions.length * 100)}<small>%</small></strong><span>OVERALL RECALL</span></div></div>
      <div className="topic-results">{results.map(({ topic, count, status }) => <article key={topic.id} className={`result-topic ${status}`}><div className="result-topic-title"><span>{String(topic.number).padStart(2, '0')}</span><strong>{topic.title}</strong><span className={`result-status ${status}`}>{status === 'strong' ? '2 of 2 · strong' : status === 'partial' ? '1 of 2 · revisit' : '0 of 2 · review'}</span></div><div className="result-meter" aria-label={`${topic.title}: ${count} of 2 correct`}>{[0, 1].map(part => <span key={part} className={part < count ? status : count === 0 ? 'review-empty' : 'empty'}/>)}</div><button className="result-review" onClick={() => onOpenGuide(topic.number)}>{count === 2 ? 'Review topic' : 'Review this topic'} <ArrowRight size={13}/></button></article>)}</div>
      <div className="result-legend"><span><i className="legend-green"/> 2 correct</span><span><i className="legend-orange"/> 1 correct</span><span><i className="legend-red"/> 0 correct</span></div><div className="result-actions"><button className="primary-button" onClick={onRestart}><RotateCcw size={15}/> Retake knowledge check</button><button className="text-button" onClick={() => onOpenGuide(1)}>Return to visual guide <ArrowRight size={14}/></button></div>
    </section><aside className="results-aside"><span className="eyebrow">HOW TO READ THIS</span><h3>One color for each topic.</h3><p>The topic status is based on its two questions. Use it to choose what to review next.</p><div className="result-key"><span className="key-dot green"/><div><strong>Green</strong><small>Both questions correct</small></div></div><div className="result-key"><span className="key-dot orange"/><div><strong>Orange</strong><small>One question correct</small></div></div><div className="result-key"><span className="key-dot red"/><div><strong>Red</strong><small>Neither question correct</small></div></div></aside></div>
}
