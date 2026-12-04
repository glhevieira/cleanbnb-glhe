import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '@/components/cleanbnb/landing';
import { landingContent } from '@/config/site';
import { pageHead } from '@/lib/seo';
import { validateProfileSearch } from '@/lib/search';
export const Route = createFileRoute('/entreprises')({
  validateSearch: validateProfileSearch,
  head: () => pageHead(landingContent.entreprise.title, landingContent.entreprise.subtitle, '/entreprises'),
  component: Page,
});
function Page() { const { profil } = Route.useSearch(); return <Landing profile="entreprise" {...(profil ? { formProfile: profil } : {})} />; }
