export default function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <a href="#top" className="brand-logo site-footer__logo" aria-label="КУЛЬТ">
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
            <p className="site-footer__description">
              Студия мужских и женских стрижек. Создаём стиль, который подходит именно вам
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">КОНТАКТЫ</h3>
            <ul className="contact-list">
              <li className="contact-list__item">
                <svg
                  className="contact-list__icon"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 14C8 14 13 9.7 13 6.2C13 3.4 10.8 1.2 8 1.2C5.2 1.2 3 3.4 3 6.2C3 9.7 8 14 8 14Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle cx="8" cy="6.2" r="1.8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <span className="contact-list__text">ул. Садовая, 15, Москва</span>
              </li>
              <li className="contact-list__item">
                <svg
                  className="contact-list__icon"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 2.5H6.8L7.8 5.2L6.4 6.3C7.1 7.8 8.2 8.9 9.7 9.6L10.8 8.2L13.5 9.2V11.5C13.5 12.1 13 12.5 12.4 12.5C7.4 12.2 3.8 8.6 3.5 3.6C3.5 3 3.9 2.5 4.5 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
                <a href="tel:+74951234567" className="contact-list__link">+7 (495) 123-45-67</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">РЕЖИМ РАБОТЫ</h3>
            <ul className="schedule-list">
              <li className="schedule-list__item">Пн–Пт: 9:00 – 21:00</li>
              <li className="schedule-list__item">Сб–Вс: 10:00 – 19:00</li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">© 2026. Все права защищены.</p>
          <a href="#privacy" className="site-footer__policy">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
}