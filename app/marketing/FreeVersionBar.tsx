'use client';
import { SITE_CLASS_COUNT, annualCentsAt, founderClosesLabel, founderPriceOpen, usd } from "../site-facts";
import Link from 'next/link';
import {useI18n} from '../i18n/LocaleProvider';
import {trackMarketingEvent} from './analytics';
import {TRIAL_DAYS} from '../prueba/trial';

/** Slim bar above every browsing page for visitors without PRO: the site works as usual with the FREE
 *  classes open, and the way to PRO is always one click away. Lessons, 3D worlds and campaign landings
 *  keep their own conversion UI, so the layout leaves the bar out there.
 *  2026-12-09 (owner: «más CTA para no suscriptos»): the bar leads with the annual plan, the default
 *  one on /pricing, with its real monthly equivalent and the founder close while it is open. */
export default function FreeVersionBar(){
 const {locale}=useI18n();const es=locale==='es';
 const annual=annualCentsAt();
 const perMonth=Math.round(annual/12);
 const founder=founderPriceOpen();
 const lead=es
  ?(founder?` · Precio fundador hasta el ${founderClosesLabel()}.`:' · Prueba las clases marcadas FREE.')
  :(founder?' · Founder price until Dec 15.':' · Try the lessons marked FREE.');
 // «7 días gratis sin tarjeta» (owner, 2026-12-22; app/prueba/trial.ts): the bar leads with the free trial. The same
 // HTML reaches every visitor, so both versions are here: `trial-cta` hides once this browser has or had a trial and
 // `trial-ended-only` then shows the annual plan again (app/marketing/marketing.css). During a trial the whole bar
 // gives way to the trial bar.
 return <aside className="mk-free-version" aria-label={es?'Versión gratis de SpanishCue':'SpanishCue free version'}>
  <p><b>{es?'Versión gratis':'Free version'}</b><span className="trial-cta">{es?` · Abre todas las clases ${TRIAL_DAYS} días gratis, sin tarjeta.`:` · Open every lesson free for ${TRIAL_DAYS} days, no card.`}</span><span className="trial-ended-only">{lead}</span>{/* Owner 2026-12-12: a link to see what PRO opens (the home catalog) right at the top. */}<Link className="mk-free-version-catalog" href="/" onClick={()=>trackMarketingEvent('cta_click',{cta_type:'view',placement:'free_version_bar_catalog',destination:'/'})}>{es?`Ver las ${SITE_CLASS_COUNT} clases`:`See all ${SITE_CLASS_COUNT} lessons`}</Link></p>
  <Link className="trial-cta" href="/prueba" onClick={()=>trackMarketingEvent('cta_click',{cta_type:'trial',placement:'free_version_bar',destination:'/prueba'})}>{es?`Probar ${TRIAL_DAYS} días gratis →`:`Try ${TRIAL_DAYS} days free →`}</Link>
  <Link className="trial-ended-only" href="/pricing" onClick={()=>trackMarketingEvent('cta_click',{cta_type:'buy',placement:'free_version_bar',destination:'/pricing'})}>{es?`Todo por ${usd(annual, "es")}/año (${usd(perMonth, "es")}/mes) →`:`Everything for ${usd(annual, "en")}/year (${usd(perMonth, "en")}/mo) →`}</Link>
 </aside>;
}
