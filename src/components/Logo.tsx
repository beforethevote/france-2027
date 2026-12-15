import wordmarkSvg from "../../brand/logo/wordmark-ink.svg?raw";
import lockupSvg from "../../brand/logo/lockup-ink.svg?raw";

/**
 * Logo « Le point » (brand/logo, D-13), lu tel quel depuis les fichiers de marque : aucune copie du dessin ici.
 * Le texte prend la couleur courante (encre, ou papier en thème sombre) ; le point prend le rouge d'édition du thème.
 */
const themed = (svg: string, label: string) =>
  svg
    .replace(/fill="#121212"/g, 'fill="currentColor"')
    .replace(/fill="#C8102E"/g, 'fill="var(--edition)"')
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true" focusable="false"')
    .replace(/ width="[\d.]+" height="[\d.]+"/, ' width="100%" height="100%"')
    + `<span class="sr-only">${label}</span>`;

const WORDMARK = themed(wordmarkSvg, "France 2027");
const LOCKUP = themed(lockupSvg, "France 2027. Comprendre avant de choisir");

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`inline-block text-ink ${className}`} dangerouslySetInnerHTML={{ __html: WORDMARK }} />;
}
export function Lockup({ className = "" }: { className?: string }) {
  return <span className={`block text-ink ${className}`} dangerouslySetInnerHTML={{ __html: LOCKUP }} />;
}
