import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '@/components/cleanbnb/landing';
import { landingContent } from '@/config/site';
import { pageHead } from '@/lib/seo';
import { validateProfileSearch } from '@/lib/search';
export const Route = createFileRoute('/airbnb')({
  validateSearch: validateProfileSearch,
  head: () => pageHead(landingContent.airbnb.title, landingContent.airbnb.subtitle, '/airbnb'),
  component: Page,
});
function Page() { const { profil } = Route.useSearch(); return <Landing profile="airbnb" {...(profil ? { formProfile: profil } : {})} />; }
