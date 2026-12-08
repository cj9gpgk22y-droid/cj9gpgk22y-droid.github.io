import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Layers3, UserRound, Mail, Send, Sparkles, GraduationCap } from 'lucide-react';
import './style.css';

const pages = [
  { id: 'home', label: 'Главная', icon: Sparkles, title: 'Привет, я\nzitraez.', eyebrow: 'ПОРТФОЛИО · 2026', text: 'Исследую, как соединить код, выразительный дизайн и внимание к деталям в одном цифровом пространстве.', action: 'Смотреть проекты' },
  { id: 'about', label: 'Обо мне', icon: UserRound, title: 'Думать.\nПроектировать.\nСоздавать.', eyebrow: 'ОБО МНЕ · ZITRAEZ', text: 'Мне нравится превращать идеи в понятные и удобные цифровые продукты. Здесь я собираю свои работы, эксперименты и заметки о процессе.', action: 'Мой подход' },
  { id: 'approach', label: 'Подход', icon: Code2, title: 'Сначала смысл.\nЗатем детали.', eyebrow: 'МОЙ ПОДХОД', text: 'Ценю ясность, аккуратность и смелые визуальные решения. Стараюсь, чтобы интерфейс был не только красивым, но и простым в использовании.', action: 'Что меня вдохновляет' },
  { id: 'inspiration', label: 'Вдохновение', icon: Sparkles, title: 'Замечать\nнеобычное\nв обычном.', eyebrow: 'ИДЕИ И НАБЛЮДЕНИЯ', text: 'Меня вдохновляют выразительная типографика, свет, цвет и маленькие детали, которые делают цифровой опыт запоминающимся.', action: 'К проектам' },
  { id: 'work', label: 'Проекты', icon: Layers3, title: 'Идеи, которые\nстановятся\nреальностью.', eyebrow: 'ИЗБРАННЫЕ РАБОТЫ', text: 'Ритм — спокойный планировщик дня: добавляй задачи, отмечай выполненное и запускай таймер фокуса. Небольшой проект о том, как успевать главное без лишней суеты.', action: 'Открыть проект', link: 'https://cj9gpgk22y-droid.github.io/ritm/' },
  { id: 'education', label: 'Образование', icon: GraduationCap, title: 'Учиться.\nПробовать.\nПрименять.', eyebrow: 'ОБУЧЕНИЕ · ZITRAEZ', text: 'Закончил обучение в EasyCode и прошёл там же курсы по искусственному интеллекту. Знания о разработке и ИИ применяю в своих цифровых проектах.', action: 'К контактам' },
  { id: 'pricing', label: 'Прайс', icon: Sparkles, title: 'Услуги и\nстоимость.', eyebrow: 'СТАРТОВЫЕ ЦЕНЫ · ₽', text: 'Ориентиры для небольших задач. Итог зависит от объёма, макета и требований.', pricing: [
    { title: 'С нейросетью и ручной проверкой', items: [['Лендинг до 5 блоков', '8 000–15 000 ₽'], ['Дополнительная страница', '2 000–4 000 ₽'], ['Небольшая функция', '2 500–6 000 ₽'], ['Правки / час', '700–1 200 ₽']] },
    { title: 'Код вручную', items: [['Лендинг до 5 блоков', '15 000–30 000 ₽'], ['Дополнительная страница', '4 000–7 000 ₽'], ['Небольшая функция', '4 000–10 000 ₽'], ['Правки / час', '900–1 500 ₽']] }
  ], note: 'Нейросеть помогает ускорить черновую работу; код, адаптивность и результат проверяю сам. В цену не входят домен, хостинг, сложный дизайн, платежи и интеграции.', action: 'Обсудить задачу' },
  { id: 'contact', label: 'Контакты', icon: Mail, title: 'Есть идея?\nДавай обсудим.', eyebrow: 'НА СВЯЗИ', text: 'Открыт к интересным задачам, сотрудничеству и новым цифровым экспериментам.', action: 'Написать мне' }
];
const actionTargets = { home: 'work', about: 'approach', approach: 'inspiration', inspiration: 'work', work: 'pricing', education: 'contact', pricing: 'contact' };
const transition = { type: 'spring', stiffness: 95, damping: 22, mass: 0.9 };
function GithubMark() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.91.1-.72.39-1.2.7-1.47-2.47-.28-5.06-1.24-5.06-5.52 0-1.22.44-2.22 1.15-3-.12-.29-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.67.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.08 5.5.4.35.75 1.02.75 2.06v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
}
function App() {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const change = (next) => setActive(Math.max(0, Math.min(pages.length - 1, next)));
  const page = pages[active];
  const Icon = page.icon;
  return <main className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="ambient ambient-three"/>
    <div className="grain" aria-hidden="true"/>
    <header className="topbar glass">
      <a className="brand" href="#home" onClick={e => {e.preventDefault();change(0)}}><span className="brand-mark"><Code2 size={17}/></span><span>ZITRAEZ</span></a>
      <div className="availability"><span className="status-dot"/> <span>Available for projects</span></div>
      <a className="top-contact" href="mailto:zitraez@gmail.com">Связаться <ArrowUpRight size={15}/></a>
    </header>
    <section className="hero-area">
      <div className="side-note"><span>DESIGN<br/>MEETS CODE</span><span className="side-line"/><span>01 — 0{pages.length}</span></div>
      <div className="hero-stage" onTouchStart={e => window.__touchX = e.touches[0].clientX} onTouchEnd={e => { const dx=e.changedTouches[0].clientX-window.__touchX; if(Math.abs(dx)>55) change(active+(dx<0?1:-1)); }}>
        <motion.div className="orb orb-large" animate={{rotate:[0,12,-8,0], y:[0,-12,6,0]}} transition={{duration:18,repeat:Infinity,ease:'easeInOut'}}><div className="orb-inner"/></motion.div>
        <motion.div className="orb orb-small" animate={{rotate:[0,-20,15,0], y:[0,10,-8,0]}} transition={{duration:13,repeat:Infinity,ease:'easeInOut'}}/>
        <motion.div className="glass-panel" layout transition={transition} drag="x" dragConstraints={{left:0,right:0}} dragElastic={0.12} onDragStart={()=>setDragging(true)} onDragEnd={(_,info)=>{setDragging(false); if(info.offset.x < -65)change(active+1);if(info.offset.x>65)change(active-1)}}>
          <div className="panel-top"><span className="eyebrow"><span className="eyebrow-dot"/>{page.eyebrow}</span><span className="panel-index">0{active+1}<span> / 0{pages.length}</span></span></div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={page.id} className={`page-content ${page.pricing?'pricing-page':''}`} initial={{opacity:0,y:24,filter:'blur(8px)',rotateX:5}} animate={{opacity:1,y:0,filter:'blur(0px)',rotateX:0}} exit={{opacity:0,y:-16,filter:'blur(6px)',rotateX:-4}} transition={{duration:.48,ease:[.22,.7,.2,1]}}>
              <div className="page-icon"><Icon size={20}/></div>
              <h1>{page.title.split('\n').map((line,i)=><React.Fragment key={line}>{i>0&&<br/>}{line}</React.Fragment>)}</h1>
              {page.pricing ? <>
                <p className="intro pricing-intro">{page.text}</p>
                <div className="price-columns">{page.pricing.map(group=><section className="price-group" key={group.title}><h2>{group.title}</h2>{group.items.map(([name,price])=><div className="price-row" key={name}><span>{name}</span><strong>{price}</strong></div>)}</section>)}</div>
                <p className="price-note">{page.note}</p>
              </> : <p className="intro">{page.text}</p>}
              {page.link ? <a className="primary-button" href={page.link} target="_blank" rel="noreferrer"><span>{page.action}</span><span className="button-icon"><ArrowUpRight size={17}/></span></a> : <button className="primary-button" onClick={()=>page.id==='contact'?window.location.href='mailto:zitraez@gmail.com':change(pages.findIndex(item=>item.id===actionTargets[page.id]))}><span>{page.action || 'Написать мне'}</span><span className="button-icon"><ArrowUpRight size={17}/></span></button>}
            </motion.div>
          </AnimatePresence>
          <div className="panel-bottom"><span className="scroll-hint">{dragging?'SWIPE TO EXPLORE':'DRAG OR SWIPE'}</span><div className="progress-track"><motion.div className="progress-fill" animate={{width:`${(active+1)/pages.length*100}%`}} transition={{duration:.5,ease:'easeOut'}}/></div><span className="panel-signature">GF®</span></div>
          <div className="glass-shine"/>
        </motion.div>
        <div className="floating-label label-left"><span className="label-bullet"/> <span>CREATIVE<br/>DEVELOPMENT</span></div>
        <div className="floating-label label-right"><span>FRONTEND<br/>EXPERIENCE</span> <ArrowUpRight size={14}/></div>
      </div>
      <div className="side-note side-note-right"><span>SCROLL / SWIPE</span><span className="side-line"/><span>© 2026</span></div>
    </section>
    <nav className="dock glass" aria-label="Навигация по портфолио">
      {pages.map((item,i)=>{const NavIcon=item.icon;return <button key={item.id} className={`dock-item ${active===i?'active':''}`} onClick={()=>change(i)} aria-current={active===i?'page':undefined}><span className="dock-icon"><NavIcon size={17}/></span><span className="dock-label">{item.label}</span></button>})}
    </nav>
    <footer className="footer"><span>DESIGNED WITH INTENTION</span><span>BUILT WITH <b>♥</b> & CODE</span><div className="socials"><a href="https://github.com" aria-label="GitHub"><GithubMark/></a><a href="https://t.me" aria-label="Telegram"><Send size={14}/></a></div></footer>
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
