export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="brand-logo site-header__logo" aria-label="КУЛЬТ — на главную">
          <svg
            className="brand-logo__mark"
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="3.2" stroke="currentColor" strokeWidth="2" />
            <circle cx="7" cy="19" r="3.2" stroke="currentColor" strokeWidth="2" />
            <line
              x1="9.8"
              y1="9.2"
              x2="22"
              y2="19.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="9.8"
              y1="16.8"
              x2="22"
              y2="6.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="brand-logo__text">КУЛЬТ</span>
        </a>

        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <a href="#services" className="site-nav__link">Услуги</a>
            </li>
            <li className="site-nav__item">
              <a href="#gallery" className="site-nav__link">Галерея</a>
            </li>
            <li className="site-nav__item">
              <a href="#team" className="site-nav__link">Команда</a>
            </li>
            <li className="site-nav__item">
              <a href="#reviews" className="site-nav__link">Отзывы</a>
            </li>
            <li className="site-nav__item">
              <a href="#contacts" className="site-nav__link">Контакты</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}