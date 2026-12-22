"use client";

import Link from "next/link";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAdditionalUserInfo,
  GoogleAuthProvider,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  type User,
} from "firebase/auth";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { firebaseAuth } from "../firebase-client";
import { useI18n } from "../i18n/LocaleProvider";
import { authMessageKeyFor, establishSession, sendVerificationAndSignOut, signOutAndClearSession } from "../ingresar/AuthForm";
import { trackMarketingEvent } from "./analytics";
import { TRIAL_DAYS } from "../prueba/trial";
import { CONTINUE_CLASS_KEY, OPEN_REGISTRATION_EVENT, shouldPromptFreeLessonRegistration } from "./free-lesson-gate.mjs";

const copy = {
  es: {
    kicker: "TU PRUEBA GRATUITA",
    title: "Tu clase sigue aquí.",
    body: "Ya probaste una buena parte. Para seguir usando esta clase gratis, crea tu cuenta gratuita y continúa exactamente donde estabas.",
    // Since 2026-12-22 a new free account starts the 7-day trial by itself (app/prueba/trial.ts, app/api/auth/session).
    proof: `Gratis · Sin tarjeta · Tu cuenta nueva abre todas las clases ${TRIAL_DAYS} días`,
    email: "Email",
    password: "Nueva contraseña",
    passwordHint: "Mínimo 6 caracteres",
    submit: "REGISTRARSE",
    google: "Registrarse con Google",
    divider: "o continúa con",
    existing: "¿Ya tienes cuenta?",
    signIn: "Entra y sigue desde aquí",
    busy: "CREANDO TU CUENTA…",
    lesson: "CLASE EN CURSO",
    legalStart: "Al registrarte, aceptas los",
    terms: "Términos",
    legalMiddle: "y la",
    privacy: "Política de privacidad",
    verifyTitle: "Revisa tu correo.",
    verifyBody: "Te enviamos un enlace para confirmar tu cuenta a",
    verifyNext: "Ábrelo y vuelve a esta pestaña: tu clase sigue aquí.",
    verifyDone: "YA CONFIRMÉ MI CORREO",
    verifyBusy: "COMPROBANDO…",
    verifyResend: "Reenviar el correo",
    verifyResent: "Te lo enviamos otra vez. Revisa también la carpeta de spam.",
    verifyNotYet: "Todavía no vemos la confirmación. Abre el enlace del correo y vuelve a intentarlo.",
    verifyBack: "Usar otro correo",
  },
  en: {
    kicker: "YOUR FREE TRIAL",
    title: "Your lesson is still here.",
    body: "You have already tried a good part of it. Create your free account to keep using this lesson and continue exactly where you left off.",
    proof: `Free · No card · Your new account opens every lesson for ${TRIAL_DAYS} days`,
    email: "Email",
    password: "New password",
    passwordHint: "At least 6 characters",
    submit: "SIGN UP",
    google: "Sign up with Google",
    divider: "or continue with",
    existing: "Already have an account?",
    signIn: "Sign in and continue here",
    busy: "CREATING YOUR ACCOUNT…",
    lesson: "LESSON IN PROGRESS",
    legalStart: "By signing up, you agree to the",
    terms: "Terms",
    legalMiddle: "and the",
    privacy: "Privacy Policy",
    verifyTitle: "Check your email.",
    verifyBody: "We sent a link to confirm your account to",
    verifyNext: "Open it and come back to this tab: your lesson is still here.",
    verifyDone: "I HAVE CONFIRMED MY EMAIL",
    verifyBusy: "CHECKING…",
    verifyResend: "Send the email again",
    verifyResent: "We sent it again. Check your spam folder too.",
    verifyNotYet: "We cannot see the confirmation yet. Open the link in the email and try again.",
    verifyBack: "Use another email",
  },
} as const;

/** Thrown when the visitor says the address is confirmed and the account still is not. */
const NOT_VERIFIED_YET = new Error("email-not-verified-yet");

export default function FreeLessonRegistrationGate({
  lessonId,
  lessonTitle,
}: {
  lessonId: number;
  lessonTitle: string;
}) {
  const { locale, t } = useI18n();
  const c = copy[locale];
  const [activeMs, setActiveMs] = useState(0);
  const [open, setOpen] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // An email account opens a session only once its address is verified (server rule since 2026-09-20):
  // the gate sends the verification mail, as /ingresar does, and waits here for the visitor to open it.
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const openedRef = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setActiveMs((value) => value + 1000);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (registered || openedRef.current || !shouldPromptFreeLessonRegistration(activeMs)) return;
    openedRef.current = true;
    setOpen(true);
    trackMarketingEvent("signup_start", {
      placement: "free_lesson_gate",
      lesson_id: lessonId,
      lesson_title: lessonTitle,
      active_seconds: Math.round(activeMs / 1000),
    });
  }, [activeMs, lessonId, lessonTitle, registered]);

  // The wall of a free class asks for the gate at once («Crear cuenta gratis y seguir»): taking the
  // event cancels it, so the page knows not to send the visitor to /ingresar.
  useEffect(() => {
    const onAsk = (event: Event) => {
      if (registered) return;
      event.preventDefault();
      if (openedRef.current) return;
      openedRef.current = true;
      setOpen(true);
      trackMarketingEvent("signup_start", { placement: "free_class_wall", lesson_id: lessonId, lesson_title: lessonTitle });
    };
    window.addEventListener(OPEN_REGISTRATION_EVENT, onAsk);
    return () => window.removeEventListener(OPEN_REGISTRATION_EVENT, onAsk);
  }, [lessonId, lessonTitle, registered]);

  useEffect(() => {
    if (pending) confirmRef.current?.focus();
  }, [pending]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => emailRef.current?.focus());
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  const finish = async (user: User) => {
    await establishSession(user);
    document.documentElement.dataset.freeLessonRegistration = "complete";
    window.dispatchEvent(new CustomEvent("spanishcue:session-ready"));
    setRegistered(true);
    setOpen(false);
  };

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await setPersistence(firebaseAuth, browserLocalPersistence);
      // The page reloads once the server has the session (AuthSessionSync): a class then continues at this step.
      try { window.sessionStorage.setItem(CONTINUE_CLASS_KEY, String(lessonId)); } catch { /* the class opens at its start */ }
      await action();
    } catch (reason) {
      setError(reason === NOT_VERIFIED_YET ? c.verifyNotYet : t(authMessageKeyFor(reason)));
    } finally {
      setBusy(false);
    }
  };

  const address = () => email.trim().toLowerCase();

  /** A verified address opens the session; an unverified one gets the verification mail and the gate waits. */
  const enter = async (user: User, intent: "initial" | "resend") => {
    if (user.emailVerified) return finish(user);
    let delivery: Awaited<ReturnType<typeof sendVerificationAndSignOut>>;
    try {
      delivery = await sendVerificationAndSignOut(user, locale, intent);
    } catch (reason) {
      // A mail went out moments ago: the visitor still needs the step that waits for it.
      if (String((reason as { code?: unknown } | null)?.code ?? "").includes("verification-cooldown")) setPending(true);
      throw reason;
    }
    // Verified a moment ago, in the mail or in another tab: a fresh sign-in carries the verified address.
    if (delivery.status === "already_verified") return finish((await signInWithEmailAndPassword(firebaseAuth, address(), password)).user);
    setPending(true);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void run(async () => {
      let user: User;
      let created = true;
      try {
        user = (await createUserWithEmailAndPassword(firebaseAuth, address(), password)).user;
      } catch (reason) {
        // The address already has an account, perhaps one left unverified at this gate when it sent no
        // mail: the same password enters it. Any other password keeps the «already in use» message.
        if (!String((reason as { code?: unknown } | null)?.code ?? "").includes("email-already-in-use")) throw reason;
        try { user = (await signInWithEmailAndPassword(firebaseAuth, address(), password)).user; } catch { throw reason; }
        created = false;
      }
      if (created) trackMarketingEvent("signup_complete", { method: "email", placement: "free_lesson_gate", lesson_id: lessonId });
      await enter(user, created ? "initial" : "resend");
    });
  };

  const confirmVerified = () => {
    void run(async () => {
      const user = (await signInWithEmailAndPassword(firebaseAuth, address(), password)).user;
      if (!user.emailVerified) {
        await signOutAndClearSession();
        throw NOT_VERIFIED_YET;
      }
      await finish(user);
    });
  };

  const resend = () => {
    void run(async () => {
      await enter((await signInWithEmailAndPassword(firebaseAuth, address(), password)).user, "resend");
      setNotice(c.verifyResent);
    });
  };

  const google = () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    void run(async () => {
      const credential = await signInWithPopup(firebaseAuth, provider);
      if (getAdditionalUserInfo(credential)?.isNewUser) trackMarketingEvent("signup_complete", { method: "google", placement: "free_lesson_gate", lesson_id: lessonId });
      await finish(credential.user);
    });
  };

  const keepFocusInside = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("input, button, a[href]") || [])
      .filter((element) => !element.hasAttribute("disabled"));
    const first = focusable[0];
    const last = focusable.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!open) return null;
  const returnTo = typeof window === "undefined" ? "/" : `${window.location.pathname}${window.location.search}`;
  return <div className="free-registration-gate" data-free-lesson-gate="open">
    <section ref={dialogRef} className="free-registration-dialog" role="dialog" aria-modal="true" aria-labelledby="free-registration-title" aria-describedby="free-registration-copy" onKeyDown={keepFocusInside}>
      <aside aria-hidden="true">
        <span>SPANISH<b>CUE</b></span>
        <img src="/brand/mascot/pointing.webp" alt="" width="900" height="1350" />
        <div><small>{c.lesson}</small><strong>{lessonTitle}</strong></div>
      </aside>
      <div className="free-registration-form" data-free-lesson-gate-step={pending ? "verify" : "form"}>
        <span className="free-registration-kicker">{c.kicker}</span>
        {pending ? <>
          <h2 id="free-registration-title">{c.verifyTitle}</h2>
          <p id="free-registration-copy">{c.verifyBody} <b>{address()}</b>. {c.verifyNext}</p>
          <div className="free-registration-verify">
            {notice && <p className="free-registration-notice" role="status">{notice}</p>}
            {error && <p className="free-registration-error" role="alert">{error}</p>}
            <button ref={confirmRef} className="free-registration-submit" type="button" onClick={confirmVerified} disabled={busy}>{busy ? c.verifyBusy : c.verifyDone}</button>
            <button className="free-registration-google" type="button" onClick={resend} disabled={busy}>{c.verifyResend}</button>
          </div>
          <p className="free-registration-existing"><button className="free-registration-link" type="button" onClick={() => { setPending(false); setError(""); setNotice(""); }} disabled={busy}>{c.verifyBack}</button></p>
        </> : <>
          <h2 id="free-registration-title">{c.title}</h2>
          <p id="free-registration-copy">{c.body}</p>
          <small className="free-registration-proof">✓ {c.proof}</small>
          <form onSubmit={submit}>
            <label>{c.email}<input ref={emailRef} type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="teacher@email.com" /></label>
            <label>{c.password}<input type="password" autoComplete="new-password" minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder={c.passwordHint} /></label>
            {error && <p className="free-registration-error" role="alert">{error}</p>}
            <button className="free-registration-submit" type="submit" disabled={busy}>{busy ? c.busy : c.submit}</button>
          </form>
          <div className="free-registration-divider"><span>{c.divider}</span></div>
          <button className="free-registration-google" type="button" onClick={google} disabled={busy}><b aria-hidden="true">G</b>{c.google}</button>
          <p className="free-registration-legal">{c.legalStart} <Link href="/terms">{c.terms}</Link> {c.legalMiddle} <Link href="/privacy">{c.privacy}</Link>.</p>
          <p className="free-registration-existing">{c.existing} <a href={`/ingresar?modo=entrar&returnTo=${encodeURIComponent(returnTo)}`}>{c.signIn}</a>.</p>
        </>}
      </div>
    </section>
  </div>;
}
