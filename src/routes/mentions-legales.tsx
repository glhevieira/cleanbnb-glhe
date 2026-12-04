import { createFileRoute } from '@tanstack/react-router';
import { LegalPage, legalContent } from '@/components/cleanbnb/legal';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/mentions-legales')({
  head: () => pageHead(`${legalContent['mentions-legales'].title} | CleanBnb Conciergerie`, `${legalContent['mentions-legales'].title} de CleanBnb Conciergerie, ménage à Paris et en Île-de-France.`, '/mentions-legales'),
  component: Page,
});
function Page() { return <LegalPage kind="mentions-legales" />; }
