import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export function NotFoundPage({
  title = 'Страница не найдена',
  description = 'Такой страницы нет или она была перемещена. Проверьте адрес или вернитесь на главную.',
}) {
  return (
    <section className={styles.wrap} aria-labelledby="not-found-title">
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.code} aria-hidden="true">
            404
          </span>
          <h1 id="not-found-title" className="page-title">
            {title}
          </h1>
          <p className={styles.text}>{description}</p>
          <div className={styles.actions}>
            <Link className="btn btn--primary btn--lg" to="/">
              На главную
            </Link>
            <Link className="btn btn--secondary btn--lg" to="/#cold">
              В меню
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
