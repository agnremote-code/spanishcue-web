export const FREE_LESSON_SAMPLE_MS = 30_000;

export function shouldPromptFreeLessonRegistration(activeMs) {
  return activeMs >= FREE_LESSON_SAMPLE_MS;
}

/** A page asks the registration gate to open now (the wall of a free class): the gate cancels the event when it takes it. */
export const OPEN_REGISTRATION_EVENT = "spanishcue:open-registration";

/**
 * sessionStorage key the gate sets to the lesson id when a registration starts. The page reloads once
 * the server has the session, and the class reads it to continue at the step the visitor was on.
 */
export const CONTINUE_CLASS_KEY = "spanishcue:continue-class";
