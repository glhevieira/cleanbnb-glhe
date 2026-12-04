import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '@/components/cleanbnb/landing';
import { landingContent } from '@/config/site';
import { pageHead } from '@/lib/seo';
import { validateProfileSearch } from '@/lib/search';
export const Route = createFileRoute('/particuliers')({
  validateSearch: validateProfileSearch,
  head: () => pageHead(landingContent.particulier.title, landingContent.particulier.subtitle, '/particuliers'),
  component: Page,
});
function Page() { const { profil } = Route.useSearch(); return <Landing profile="particulier" {...(profil ? { formProfile: profil } : {})} />; }
