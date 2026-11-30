import type { FaqItem } from '../content/faq';
import { Icon } from './Icon';

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((item, i) => (
        <details key={item.id} id={item.id} className="faq__item reveal" style={{ ['--d' as string]: `${Math.min(i, 6) * 50}ms` }}>
          <summary>
            <span>{item.q}</span>
            <span className="faq__icon" aria-hidden="true">
              <Icon name="plus" size={20} />
            </span>
          </summary>
          <div className="faq__answer">
            {item.a.map((p, k) => (
              <p key={k}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
