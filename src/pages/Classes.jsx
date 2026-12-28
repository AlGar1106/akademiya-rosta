import { useState } from 'react';
import { programs } from '../data.js';
import { filterPrograms } from '../validation.js';
import ProgramCard from '../components/ProgramCard.jsx';
import { DemoNote, PageIntro, TrialCTA } from '../components/Sections.jsx';
export default function Classes() {
 const [age,setAge] = useState(''); const [category,setCategory] = useState('Все направления'); const [query,setQuery] = useState('');
 const categories = ['Все направления',...new Set(programs.map(p=>p.category))];
 const found = filterPrograms(programs,age,category,query);
 function reset(){setAge('');setCategory('Все направления');setQuery('');}
 return <><PageIntro label="НАЙТИ СВОЁ" title="Занятия, в которые хочется возвращаться."><p>От первых школьных открытий до собственных цифровых проектов. Выберите то, что сейчас интересно ребёнку.</p></PageIntro><section className="container catalog-section"><div className="catalog-filters"><label>Возраст<select value={age} onChange={e=>setAge(e.target.value)}><option value="">Любой возраст</option>{Array.from({length:14},(_,i)=>i+5).map(v=><option key={v} value={v}>{v} лет</option>)}</select></label><label>Поиск по занятиям<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Название или интерес" /></label></div><div className="filter-tabs" role="group" aria-label="Направления">{categories.map(c=><button key={c} className={c===category?'active':''} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="results-count" role="status">Найдено направлений: {found.length}</p>{found.length ? <div className="program-grid">{found.map(p=><ProgramCard key={p.id} program={p} />)}</div> : <div className="empty-state"><h2>Пока нет совпадений</h2><p>Попробуйте другой возраст, направление или название.</p><button className="button primary" onClick={reset}>Сбросить фильтры</button></div>}<DemoNote /></section><TrialCTA /></>;
}
