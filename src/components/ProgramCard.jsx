import { Link } from 'react-router';
import Icon from './Icon.jsx';
export default function ProgramCard({ program }) {
 return <article className={'program-card ' + program.color}>
  <div className="program-card-top"><span className="program-icon"><Icon name={program.icon} size={38} /></span><span className="age-tag">{program.minAge}–{program.maxAge} лет</span></div>
  <p className="program-category">{program.category}</p><h3>{program.title}</h3><p className="program-copy">{program.description}</p>
  <div className="program-meta"><span><Icon name="clock" size={17} />{program.duration}</span><span>{program.format}</span></div>
  <Link className="card-link" to={'/trial?program=' + program.id}>Выбрать занятие</Link>
 </article>;
}
