import { PixelFace } from '../components/AppUI';
import { Icon } from '../components/Icon';
import { href } from '../config';

export function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <PixelFace level="danger" size={120} finito className="reveal" />
        <p className="eyebrow reveal">Erreur 404</p>
        <h1 className="page-hero__title reveal">Cette page, c’est finito.</h1>
        <p className="lead reveal">Elle n’existe pas ou a été déplacée. Ton budget, lui, va très bien.</p>
        <div className="center-row reveal">
          <a className="btn btn--primary" href={href('/')}>
            Retour à l’accueil
            <Icon name="arrowRight" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
