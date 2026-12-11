/** Legacy shared LogoMark adapter. Always use the approved official emblem,
 * never the retired blue orbital/1A placeholder.
 */
export function LogoMark({ className }: { className?: string }) {
  return <img src="/brand/oneai-official-symbol-transparent.webp" alt="" aria-hidden="true" width={40} height={40} className={className} />;
}
