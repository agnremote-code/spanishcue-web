'use client';
import { useState, type FormEvent } from 'react';
import { GIFT_LESSON_LEVEL, GIFT_LESSON_PATH, GIFT_LESSON_PITCH, GIFT_LESSON_TITLE, GIFT_POPUP_STORAGE_KEY } from './gift';
import { promoWeekActive } from '../promo-config';
import styles from './newsletter.module.css';
import { signupOrigin } from '../marketing/signup-origin-client';
import { SITE_CLASS_COUNT } from '../site-facts';
import { TRIAL_DAYS } from '../prueba/trial';
import { applyTrialToPage } from '../prueba/trial-client';
import TrialOpened, { type TrialAnswer } from '../prueba/TrialOpened';

function remember(value: string) {
  try { window.localStorage.setItem(GIFT_POPUP_STORAGE_KEY, value); } catch { /* private mode: the popup may ask again */ }
}

/**
 * Email → gift grammar class. Shared by the popup and /clase-gratis.
 * `offer="trial"` (the popup, owner 2026-12-22): the same email opens every class for 7 days (app/prueba/trial.ts),
 * so the form and its answer speak of the trial. The API decides what the email really opens; this follows it.
 */
export function GiftSignupForm({ source, locale = 'es', offer = 'gift' }: { source: string; locale?: 'es' | 'en'; offer?: 'gift' | 'trial' }) {
  const es = locale === 'es';
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  const [trial, setTrial] = useState<TrialAnswer>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState('sending'); setError('');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), consent: data.get('consent') === 'on', website: data.get('website'), source, origin: signupOrigin(), ...(offer === 'trial' ? { variant: 'prueba' } : {}) }),
      });
      const body = await response.json().catch(() => ({})) as { message?: string; trial?: TrialAnswer };
      if (!response.ok) { setError((es && body.message) || (es ? 'No pudimos guardar tu email. Inténtalo de nuevo.' : 'We could not save your email. Please try again.')); setState('idle'); return; }
      remember('joined');
      setTrial(body.trial ?? null);
      setState('done');
      if (body.trial?.state === 'active') applyTrialToPage();
    } catch {
      setError(es ? 'No hay conexión. Inténtalo de nuevo.' : 'No connection. Please try again.'); setState('idle');
    }
  }
  const placement = offer === 'trial' ? 'trial_popup' : 'gift_form';
  if (state === 'done' && trial?.state === 'active') return <div className={styles.done} role="status"><TrialOpened trial={trial} locale={locale} placement={placement} /></div>;
  if (state === 'done') return (
    <div className={styles.done} role="status">
      {trial && (offer === 'trial' || trial.state === 'mail') ? <TrialOpened trial={trial} locale={locale} placement={placement} /> : null}
      {/* An email from before the trial existed has no days of its own: the free account starts them. */}
      {!trial && offer === 'trial' ? <div className="trial-opened" data-trial-state="account">
        <p className="trial-opened-title">{es ? 'Ese email ya estaba en nuestra lista' : 'That email was already on our list'}</p>
        <p>{es ? `Para abrir tus ${TRIAL_DAYS} días gratis, crea tu cuenta gratis con ese email: no pide tarjeta y la prueba se activa sola al entrar.` : `To open your ${TRIAL_DAYS} free days, create your free account with that email: no card, and the trial starts by itself when you sign in.`}</p>
        <p className="trial-opened-links"><a href="/ingresar?modo=registro&returnTo=%2F">{es ? 'Crear mi cuenta gratis →' : 'Create my free account →'}</a></p>
      </div> : null}
      <p className={styles.lesson}>{es ? '¡Listo! La clase ya está desbloqueada en este navegador. También te la enviamos por email.' : 'Done! The lesson is now unlocked in this browser. We also sent it to your email.'}</p>
      <a className={styles.open} href={GIFT_LESSON_PATH}>{es ? 'Abrir la clase' : 'Open the lesson'}</a>
      {es && promoWeekActive() ? <a className={styles.promo} href="/pricing">¿Quieres todas las clases? 10 días de PRO por US$0,99 →</a> : null}
    </div>
  );
  return (
    <form className={styles.form} onSubmit={submit}>
      <label className={styles.honeypot} aria-hidden="true">{es ? 'Sitio web' : 'Website'}<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <input className={styles.input} type="email" name="email" required maxLength={254} autoComplete="email" placeholder={es ? 'tu@email.com' : 'you@email.com'} aria-label={es ? 'Tu email' : 'Your email'} />
      <label className={styles.consent}><input type="checkbox" name="consent" required />{es ? 'Quiero recibir la newsletter de SpanishCue con ideas para mis clases de ELE. Puedo darme de baja cuando quiera.' : 'I want the SpanishCue newsletter with ideas for my Spanish lessons. I can unsubscribe at any time.'}</label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.submit} type="submit" disabled={state === 'sending'}>{state === 'sending' ? (es ? 'Desbloqueando…' : 'Unlocking…') : offer === 'trial' ? (es ? `Abrir todo ${TRIAL_DAYS} días gratis` : `Open everything free for ${TRIAL_DAYS} days`) : (es ? 'Desbloquear la clase gratis' : 'Unlock the free lesson')}</button>
    </form>
  );
}

export function GiftPitch({ heading = 'h2', topic, locale = 'es', offer = 'gift' }: { heading?: 'h1' | 'h2'; topic?: string; locale?: 'es' | 'en'; offer?: 'gift' | 'trial' }) {
  const Title = heading;
  // The free trial (app/prueba/trial.ts): every class for 7 days with the same email, no card.
  if (offer === 'trial') return locale === 'en' ? (
    <div className={styles.copy}>
      <p className={styles.kicker}>For Spanish teachers</p>
      <Title className={styles.title}>Open all {SITE_CLASS_COUNT} lessons free for {TRIAL_DAYS} days, no card</Title>
      <p className={styles.lead}>Complete lessons to teach live, A1 to C2: grammar with self-correcting practice, listening with audio and conversation. Leave your email and they open right away in this browser. Nothing is charged when it ends.</p>
    </div>
  ) : (
    <div className={styles.copy}>
      <p className={styles.kicker}>{topic ? `¿Das clases de ${topic}? Para profes de ELE` : 'Para profes de ELE'}</p>
      <Title className={styles.title}>Abre las {SITE_CLASS_COUNT} clases {TRIAL_DAYS} días gratis, sin tarjeta</Title>
      <p className={styles.lead}>Clases completas para dar en vivo, de A1 a C2: gramática con práctica corregida, comprensión auditiva con audio y conversación. Deja tu email y se abren al instante en este navegador. Al terminar no se cobra nada.</p>
    </div>
  );
  if (locale === 'en') return (
    <div className={styles.copy}>
      <p className={styles.kicker}>A gift for Spanish teachers</p>
      <Title className={styles.title}>Unlock a PRO grammar lesson for free</Title>
      <p className={styles.lesson}>«{GIFT_LESSON_TITLE}» · {GIFT_LESSON_LEVEL}</p>
      <p className={styles.lead}>The Spanish imperfect: describing how things used to be, past habits and what was going on. A complete lesson to teach live, with explanation, audio, practice and conversation. Leave your email and it opens right away.</p>
    </div>
  );
  return (
    <div className={styles.copy}>
      <p className={styles.kicker}>{topic ? `¿Das clases de ${topic}? Regalo para profes de ELE` : 'Regalo para profes de ELE'}</p>
      <Title className={styles.title}>Desbloquea gratis una clase PRO de gramática</Title>
      <p className={styles.lesson}>«{GIFT_LESSON_TITLE}» · {GIFT_LESSON_LEVEL}</p>
      <p className={styles.lead}>{GIFT_LESSON_PITCH} Una clase completa para dar en vivo, con explicación, audio, práctica y conversación. Deja tu email y se abre al instante.</p>
    </div>
  );
}

export { remember as rememberGiftPopup };
