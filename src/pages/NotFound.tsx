import { Link } from 'react-router-dom';
import { useLang } from '../i18n';

export default function NotFound() {
  const { t, p } = useLang();
  return (
    <section className="notfound">
      <div className="container" style={{ display: 'grid', gap: 18, justifyItems: 'center' }}>
        <h1 className="grad-text">404</h1>
        <h2>{t.notFound.title}</h2>
        <p className="lead">{t.notFound.text}</p>
        <Link to={p('/')} className="btn btn--primary">
          {t.notFound.home}
        </Link>
      </div>
    </section>
  );
}
