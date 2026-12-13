// Textes du graphique en trois langues. La langue est choisie à la compilation (VITE_LANGUE = fr, es ou it).
// Le séparateur décimal est la virgule dans les trois langues.
export const LANGUES = {
  fr: {
    titre: 'Les Démocrates obtiennent leur meilleur score depuis 1974',
    chapo: 'Écart entre les deux partis au vote national pour la Chambre des représentants, à chaque élection de mi-mandat depuis 1946 : plus la vague est haute, plus la victoire est large',
    cle: ['Avance démocrate', 'Avance républicaine'],
    points: 'pts',
    egalite: 'égalité',
    niveau: 'niveau de 1974 (Watergate)',
    partis: { D: 'démocrate', R: 'républicain' },
    avance: { D: 'Avance démocrate', R: 'Avance républicaine', E: 'Égalité' },
    president: (n, p) => `${n} (${p}) à la Maison-Blanche`,
    unite: (v) => `${v} points`,
    graphique: 'Graphique en forme de vagues : pour chacune des 21 élections de mi-mandat depuis 1946, une vague dont la hauteur correspond à l’écart entre démocrates et républicains au vote national pour la Chambre. La vague de 2026, avec 14,1 points d’avance démocrate, n’est dépassée que par celle de 1974 (16,6 points).',
    note: 'Les écarts sont calculés sur l’ensemble des voix exprimées. 1946-2022 : Popular Vote Analytics ; 2026 : Cook Political Report, résultats non certifiés.',
    source: 'Sources : Popular Vote Analytics, Cook Political Report - Graphique : Le Grand Continent'
  },
  es: {
    titre: 'Los demócratas logran su mejor resultado desde 1974',
    chapo: 'Diferencia entre los dos partidos en el voto nacional a la Cámara de Representantes en cada elección de medio mandato desde 1946: cuanto más alta la ola, más amplia la victoria',
    cle: ['Ventaja demócrata', 'Ventaja republicana'],
    points: 'ptos.',
    egalite: 'empate',
    niveau: 'nivel de 1974 (Watergate)',
    partis: { D: 'demócrata', R: 'republicano' },
    avance: { D: 'Ventaja demócrata', R: 'Ventaja republicana', E: 'Empate' },
    president: (n, p) => `${n} (${p}) en la Casa Blanca`,
    unite: (v) => `${v} puntos`,
    graphique: 'Gráfico en forma de olas: para cada una de las 21 elecciones de medio mandato desde 1946, una ola cuya altura corresponde a la diferencia entre demócratas y republicanos en el voto nacional a la Cámara. La ola de 2026, con 14,1 puntos de ventaja demócrata, solo es superada por la de 1974 (16,6 puntos).',
    note: 'Las diferencias se calculan sobre el total de votos emitidos. 1946-2022: Popular Vote Analytics; 2026: Cook Political Report, resultados no certificados.',
    source: 'Fuentes: Popular Vote Analytics, Cook Political Report - Gráfico: El Grand Continent'
  },
  it: {
    titre: 'I democratici ottengono il miglior risultato dal 1974',
    chapo: 'Scarto tra i due partiti nel voto nazionale per la Camera dei rappresentanti, a ogni elezione di metà mandato dal 1946: più l’onda è alta, più ampia è la vittoria',
    cle: ['Vantaggio democratico', 'Vantaggio repubblicano'],
    points: 'pt',
    egalite: 'parità',
    niveau: 'livello del 1974 (Watergate)',
    partis: { D: 'democratico', R: 'repubblicano' },
    avance: { D: 'Vantaggio democratico', R: 'Vantaggio repubblicano', E: 'Parità' },
    president: (n, p) => `${n} (${p}) alla Casa Bianca`,
    unite: (v) => `${v} punti`,
    graphique: 'Grafico a forma di onde: per ciascuna delle 21 elezioni di metà mandato dal 1946, un’onda la cui altezza corrisponde allo scarto tra democratici e repubblicani nel voto nazionale per la Camera. L’onda del 2026, con 14,1 punti di vantaggio democratico, è superata solo da quella del 1974 (16,6 punti).',
    note: 'Gli scarti sono calcolati sul totale dei voti espressi. 1946-2022: Popular Vote Analytics; 2026: Cook Political Report, risultati non certificati.',
    source: 'Fonti: Popular Vote Analytics, Cook Political Report - Grafico: Il Grand Continent'
  }
};
export const LANGUE = (import.meta.env?.VITE_LANGUE || 'fr');
export const T = LANGUES[LANGUE];
export const virgule = (v) => Math.abs(v).toFixed(1).replace('.', ',');
