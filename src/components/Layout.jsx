import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { center } from '../data.js';
import Icon from './Icon.jsx';
const links = [['/', 'Главная'], ['/classes', 'Занятия'], ['/schedule', 'Расписание'], ['/about', 'О центре'], ['/contacts', 'Контакты']];
export function Brand() { return <Link className="brand" to="/" aria-label="Академия Роста — главная"><img className="brand-logo" src={import.meta.env.BASE_URL + "images/academy-logo.svg"} alt="Эмблема Академии Роста" /><span>Академия<br /><strong>Роста<span className="brand-dot">.</span></strong></span></Link>; }
export default function Layout() {
 const [open, setOpen] = useState(false);
 const location = useLocation();
 useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);
 return <>
  <a className="skip-link" href="#main">Перейти к содержимому</a>
  <div className="topbar"><div className="container"><span><Icon name="pin" size={15} />{center.city}, {center.address}</span><a href={'tel:' + center.phoneHref}>{center.phone}</a></div></div>
  <header className="site-header"><div className="container header-inner"><Brand /><nav className={open ? 'main-nav is-open' : 'main-nav'} id="main-nav" aria-label="Основное меню">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav><Link className="button primary header-cta" to="/trial">Пробное занятие</Link><button className="menu-button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button></div></header>
  <main id="main"><Outlet /></main>
  <footer className="site-footer"><div className="container footer-grid"><div><Brand /><p>Место, где интересно учиться<br />и не страшно пробовать.</p></div><div><h2>Знакомство с центром</h2>{links.slice(1).map(([to,label]) => <Link key={to} to={to}>{label}</Link>)}</div><div><h2>Давайте поговорим</h2><a href={'tel:' + center.phoneHref}>{center.phone}</a><a href={'mailto:' + center.email}>{center.email}</a><p>{center.city},<br />{center.address}</p></div><div><h2>Первый шаг</h2><p>Выберите направление,<br />которое увлечёт ребёнка.</p><Link className="button light" to="/trial">Выбрать пробное</Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Академия Роста</span><span>Учебная версия сайта. Формы работают в демонстрационном режиме.</span></div></footer>
 </>;
}
