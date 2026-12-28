import { Routes, Route, Link } from 'react-router';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Classes from './pages/Classes.jsx';
import Schedule from './pages/Schedule.jsx';
import About from './pages/About.jsx';
import Trial from './pages/Trial.jsx';
import Contacts from './pages/Contacts.jsx';
export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="classes" element={<Classes/>}/><Route path="schedule" element={<Schedule/>}/><Route path="about" element={<About/>}/><Route path="trial" element={<Trial/>}/><Route path="contacts" element={<Contacts/>}/><Route path="*" element={<section className="container empty-state"><h1>Кажется, эта страница ещё не выросла.</h1><p>Начнём с главной?</p><Link className="button primary" to="/">На главную</Link></section>}/></Route></Routes>;}
