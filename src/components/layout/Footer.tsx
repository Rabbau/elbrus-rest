export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="logo logo--footer" href="#top" aria-label="Эльбрус — наверх">
          <svg className="logo__mark" viewBox="0 0 44 32" aria-hidden="true">
            <path d="M2 30 15 8l7 11 4-6 16 17H2Z" fill="currentColor" />
            <path d="m15 8 4.5 7.2L15 20l-4-4.8L15 8Z" fill="#252423" />
          </svg>
          <span className="logo__text">
            <span className="logo__name">ЭЛЬБРУС</span>
            <span className="logo__sub">ресторан доставки</span>
          </span>
        </a>

        <p className="footer__copy">© 2026 «Эльбрус». Все права защищены.</p>

        <nav className="footer__nav" aria-label="Документы">
          <a href="#about">О ресторане</a>
          <a href="#contacts">Контакты</a>
          <a href="#privacy">Политика конфиденциальности</a>
        </nav>
      </div>
    </footer>
  )
}
