import { createFileRoute } from '@tanstack/react-router';
import { LegalPage, legalContent } from '@/components/cleanbnb/legal';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/confidentialite')({
  head: () => pageHead(`${legalContent['confidentialite'].title} | CleanBnb Conciergerie`, `${legalContent['confidentialite'].title} de CleanBnb Conciergerie, ménage à Paris et en Île-de-France.`, '/confidentialite'),
  component: Page,
});
function Page() { return <LegalPage kind="confidentialite" />; }
