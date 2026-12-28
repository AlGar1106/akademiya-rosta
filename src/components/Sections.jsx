import { Link } from 'react-router';
import Icon from './Icon.jsx';
export function PageIntro({ label, title, children }) { return <section className="page-intro container"><p className="eyebrow">{label}</p><h1>{title}</h1>{children && <div className="page-description">{children}</div>}</section>; }
export function TrialCTA() { return <section className="container cta-section"><div><p className="eyebrow">НАЧНЁМ СО ЗНАКОМСТВА</p><h2>Большое увлечение<br />начинается с маленького шага.</h2><p>Поможем выбрать направление и познакомиться с форматом занятий.</p></div><Link className="button primary" to="/trial">На пробное занятие</Link><Icon className="cta-spark" name="spark" size={100} /></section>; }
export function DemoNote({ children }) { return <p className="demo-note"><Icon name="book" size={17} />{children || 'Возрастные группы и длительность приведены для учебного каталога. Актуальные условия уточняйте в центре.'}</p>; }
