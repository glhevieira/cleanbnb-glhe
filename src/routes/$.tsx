import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/$')({
  head: ({ params }) => ({ ...pageHead('Page introuvable | CleanBnb Conciergerie', 'Cette page CleanBnb est introuvable. Retrouvez nos offres de ménage à Paris et en Île-de-France.', `/${params._splat ?? ''}`), meta: [...pageHead('Page introuvable | CleanBnb Conciergerie', 'Cette page CleanBnb est introuvable.', `/${params._splat ?? ''}`).meta, { name: 'robots', content: 'noindex' }], links: [] }),
  component: NotFoundPage,
});
function NotFoundPage() {
  return <section className="section"><div className="container-wide text-center py-20"><p className="text-secondary font-display text-7xl">404</p><h1 className="text-3xl mt-4">Page introuvable</h1><p className="mt-4">La page que vous cherchez n’existe pas ou a été déplacée.</p><Button asChild variant="navy" size="lg" className="mt-7"><Link to="/">Revenir à l’accueil</Link></Button></div></section>;
}