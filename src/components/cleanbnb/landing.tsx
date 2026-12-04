import { ShieldCheck, Users, CalendarCheck } from 'lucide-react';
import { landingContent, type Profile } from '@/config/site';
import { Hero, TrustBar, SectionHeading, Process, Reviews, FAQ, TaxCreditSimulator } from './shared';
import { LeadSection } from './lead-form';
export function Landing({ profile, formProfile }: { profile: Profile; formProfile?: Profile }) {
  const data = landingContent[profile]; const icons = [ShieldCheck, Users, CalendarCheck];
  return <><Hero title={data.h1} subtitle={data.subtitle} /><TrustBar /><section className="section"><div className="container-wide"><SectionHeading title="La même exigence, à chaque passage." center /><div className="pillar-grid">{data.benefits.map(([title, detail], i) => { const Icon = icons[i]; return <div key={title}>{Icon && <Icon className="pillar-icon" />}<h3>{title}</h3>{detail && <p>{detail}</p>}</div>; })}</div>{profile === 'particulier' && <div className="max-w-lg mx-auto mt-10"><TaxCreditSimulator /></div>}</div></section><Process titles={data.steps} details={data.stepDetails} /><Reviews index={data.testimonial} /><FAQ items={data.faq} /><LeadSection profile={formProfile ?? profile} /></>;
}
