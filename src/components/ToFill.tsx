/**
 * Information manquante : jamais inventée, toujours visible.
 *
 * Chaque marqueur rendu est enregistré ; la compilation affiche la liste complète
 * de ce qu'il reste à compléter avant la publication.
 */

const missing = new Map<string, Set<string>>();
let currentPage = '';

export function setCurrentPage(path: string) {
  currentPage = path;
}

export function missingReport(): { label: string; pages: string[] }[] {
  return [...missing.entries()].map(([label, pages]) => ({ label, pages: [...pages].sort() }));
}

export function ToFill({ label }: { label: string }) {
  if (!missing.has(label)) missing.set(label, new Set());
  missing.get(label)!.add(currentPage);
  return (
    <mark className="tofill" title="Information à compléter avant publication">
      [À compléter : {label}]
    </mark>
  );
}

/** Affiche la valeur si elle existe, sinon un marqueur « À compléter ». */
export function Value({ value, label }: { value: string | null | undefined; label: string }) {
  return value ? <>{value}</> : <ToFill label={label} />;
}
