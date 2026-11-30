import { config } from '../config';
import { Icon } from './Icon';

/**
 * Boutons de téléchargement. Sans lien de fiche store, ils annoncent « Bientôt » et ne mènent nulle part :
 * on n'affiche jamais un faux lien de téléchargement.
 *
 * Pour les badges officiels Apple et Google, voir README (« Badges des stores ») : leurs règles
 * d'utilisation imposent les fichiers fournis par Apple et Google.
 */
export function StoreButtons({ compact = false }: { compact?: boolean }) {
  const stores = [
    { key: 'ios', url: config.appStoreUrl, store: 'App Store', device: 'iPhone' },
    { key: 'android', url: config.playStoreUrl, store: 'Google Play', device: 'Android' },
  ];
  return (
    <div className={['stores', compact ? 'stores--compact' : ''].join(' ')}>
      {stores.map((s) =>
        s.url ? (
          <a key={s.key} className="store" href={s.url} rel="noopener" target="_blank">
            <Icon name="phone" size={22} />
            <span>
              <small>Télécharger sur</small>
              <strong>{s.store}</strong>
            </span>
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        ) : (
          <span key={s.key} className="store store--soon" aria-label={`Bientôt sur ${s.store} pour ${s.device}`}>
            <Icon name="phone" size={22} />
            <span aria-hidden="true">
              <small>Bientôt sur</small>
              <strong>{s.store}</strong>
            </span>
          </span>
        ),
      )}
    </div>
  );
}
