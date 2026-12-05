/* Remounts on every route change, so each page fades in. Opacity only: a transform here
   would become the containing block for fixed children such as the consult modal. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
