# CTA que venda (2026-12-22)

Owner request (Ale, 2026-12-22, project chat): «NECESITAMOS CTA QUE VENDA». Google sends clicks and nobody buys.
Read together with `docs/prueba-gratis.md` (the 7-day free trial these buttons lead to).

## What was wrong

Mapped in production on ten of the pages that receive the clicks (Search Console, 28 days):

- up to eleven places with an offer on one page (top bar, menu, hero buttons, general offer under the title, PDF door,
  class recording, featured class, class cards, closing band, closing offer, sticky bar, exit offer), each saying
  something different;
- none of them on the first screen of a laptop: the hero was text only and the first offer started below the fold;
- nearly all of them sold the whole catalog, not the topic the teacher had just searched;
- the featured class asked for the subscription cold («Desbloquear · precio al mes»);
- on the public page of a PRO class the buttons were a screen and a half down, with no picture of the class.

## What a visitor sees now

One thing is sold first: the finished class of the page's own topic, and its button opens it.

| Where | What |
| --- | --- |
| Exercise, activity, topic, level, format and format-by-level pages | `HeroWithClass` puts `ClassOffer` beside the title from 1040 px, and under it on a phone (where it replaces the general card, which would say it twice). The class is `heroClassFor(lessonIds, path)`: of the page's own classes, a PRO one of the kind the teacher searched (listening on listening pages, conversation on conversation pages, grammar elsewhere), a classic class before a 3D world, one level before all levels. |
| Guides | The first PRO class the guide cites, beside the title, desktop only (on a phone that slot already holds the page's own offer: the PDF door or the general card). |
| Featured class and class recording | The same button. «Suscribirme · precio» stays next to it as the direct way to pay. |
| General offer under the title, closing band | Their trial button ends inside the same class (`trialReturnTo`). The band leads with the trial; the annual plan is its main button again once a trial is running or over. |
| Public page of a PRO class (`app/vista-previa`) | The button and the class on screen (its recording, else its cover) on the first screen. The wall below keeps every option. |
| `/prueba?returnTo=<class>` | Shows the class (cover, name, level) above the form, so the email reads as the last step. |

The button is «Abrir esta clase gratis →» = `/prueba?returnTo=<class>` (`classTrialHref`): the email starts the trial
and the teacher lands inside that class.

## States

The pages are the same HTML for every visitor, so the states are CSS (`app/marketing/marketing.css`). Every block that
sells one class carries `class-cta`.

| Visitor | Main button |
| --- | --- |
| Never had the trial (`body.has-free-bar`) | «Abrir esta clase gratis →» (`trial-cta`), with the 24-hour pass as the second way |
| Trial over (`html.sc-trial-ended`) | The 24-hour pass (`trial-ended-only`) |
| PRO or trial running (no `has-free-bar`, or `html.sc-trial`) | «Abrir la clase →» straight to the class (`class-cta-open`) |
| A teacher's student (`html.sc-student`) | Nothing: no card, no trial, no pass, no price |

The public page of a class has no `has-free-bar` (it is a lesson address): it uses `trial-cta` and `trial-ended-only`
only, and a visitor with access never sees it because the Worker serves the class there.

Fixed on the way, because they were in front of the same visitors: every guide was more than 3,000 px wide on a
phone (its row of section links did not scroll inside its card), and the top bar was 1 px wider than a 375 px
screen after the trial.

## Rules kept

- A teacher's students never see an offer (`tests/student-view.test.mjs`); the rule that shows `class-cta-open`
  excludes them, because their page has no free bar either.
- Nothing of this is in `/material-ele/fichas-gratis` or `/fichas-para-profes`.
- 3D worlds are an extra (owner, 2026-12-21): a page shows one beside its title only when it has no other class.
- A free class is never sold as a trial: its card says «Con la cuenta gratis, sin tarjeta, se abre entera.»
- Prices and counts come from `app/site-facts.ts`.
- The recording on the class page is muted, has controls and loads nothing until play is pressed.

## Measuring

`cta_click` placements (GA4, and `funnel_events` where the trial page records the lead):

- class card: `hero_class_trial`, `hero_class_cover`, `hero_class_pass`, `hero_class_open`; in guides `guide_hero_class_*`;
- featured class: `featured_class_trial`, `featured_class_pass`, `featured_class_open`;
- recording: `preview_video_trial`, `preview_video_pass`, `preview_video_open`;
- closing band: `buy_band_trial`, `buy_band_annual`, `buy_band_monthly`;
- class page: `preview_hero_trial`, `preview_hero_pass` (the wall keeps `preview_wall_trial`).

What has to move: trials started (email trials = `newsletter_subscribers` created after the trial launch; account
trials = `access_grants` with `source = 'free_trial'`), then payments by teachers who had one. Baselines of
2026-12-22 are in `docs/prueba-gratis.md`.

Tests: `tests/cta-que-venda.test.mjs` (source rules) and `tests/cta-que-venda-rendered.test.mjs` (built Worker).

## Exercise pages: useful first (2026-12-28)

`/material-ele/ejercicio/*` brings the steadiest non-seasonal clicks and sold nothing. Five AI tools consulted with the
Search Console data agreed on the cause: several offers before the exercise and no useful next step for a teacher.

- The general offer (`InlineProOffer`) comes after the exercise (`BancoFrame offerAfter`). The class card stays beside the title.
- «Mandárselo a un alumno» (`app/material-ele/ExerciseShare.tsx`): a message with the link `?alumno=1#ejercicio`, by
  WhatsApp or copied. The student does it without signing up, sees no offers on that visit (`STUDENT_LINK_PARAM`, no
  cookie) and sends back the mark and the sentences to review. After sending, the teacher is offered the free account.
- Nothing is stored on the server: the result travels in the message the student sends.
- GA4 `cta_click` placements: `exercise_share`, `exercise_checked_share` (+ `_whatsapp`, `_copy`, `_account`) and
  `exercise_result_whatsapp` / `_copy` for the student.
- Every exercise page links to eight others (`app/material-ele/ejercicios-relacionados.ts`).
