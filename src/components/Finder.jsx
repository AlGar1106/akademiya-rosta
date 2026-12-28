import { useState } from 'react';
import { Link } from 'react-router';
import { interests, programs } from '../data.js';
import Icon from './Icon.jsx';
export default function Finder() {
 const [age,setAge] = useState('8');
 const [interest,setInterest] = useState('all');
 const [show,setShow] = useState(false);
 const matches = programs.filter(p => Number(age) >= p.minAge && Number(age) <= p.maxAge && (interest === 'all' || p.interest === interest));
 return <section className="finder" id="finder"><div className="container finder-inner"><div className="finder-title"><span className="mini-icon"><Icon name="spark" /></span><h2>Что увлечёт<br />вашего ребёнка?</h2><p>Найдём, с чего начать.</p></div><form className="finder-form" onSubmit={e=>{e.preventDefault();setShow(true);}}><label>Возраст ребёнка<select value={age} onChange={e=>{setAge(e.target.value);setShow(false);}}>{Array.from({length:14},(_,i)=>i+5).map(v=><option key={v} value={v}>{v} лет</option>)}</select></label><label>Что ему нравится<select value={interest} onChange={e=>{setInterest(e.target.value);setShow(false);}}>{interests.map(v=><option key={v.id} value={v.id}>{v.label}</option>)}</select></label><button className="button primary" type="submit">Подобрать занятия</button></form>{show && <div className="finder-results" role="status">{matches.length ? <><h3>Можно начать с этих направлений</h3><div>{matches.map(p=><Link className={'recommendation '+p.color} key={p.id} to={'/trial?program='+p.id+'&age='+age}><Icon name={p.icon} size={22} />{p.title}</Link>)}</div></> : <><h3>Точного совпадения пока нет</h3><p>Расскажите о ребёнке — подберём вариант вместе.</p><Link to="/contacts" className="text-link">Задать вопрос</Link></>}</div>}</div></section>;
}
