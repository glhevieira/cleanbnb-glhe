import { createFileRoute } from '@tanstack/react-router';
import { LegalPage, legalContent } from '@/components/cleanbnb/legal';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/cgv')({
  head: () => pageHead(`${legalContent['cgv'].title} | CleanBnb Conciergerie`, `${legalContent['cgv'].title} de CleanBnb Conciergerie, ménage à Paris et en Île-de-France.`, '/cgv'),
  component: Page,
});
function Page() { return <LegalPage kind="cgv" />; }
