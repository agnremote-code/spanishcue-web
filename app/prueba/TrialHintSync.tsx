"use client";
import { useEffect } from "react";
import { rememberTrialEnd } from "./trial-client";

/** Next to «tu prueba terminó» on a private page: the browser remembers it (see rememberTrialEnd). Renders nothing. */
export default function TrialHintSync({ end }: { end: number }) {
  useEffect(() => { rememberTrialEnd(end); }, [end]);
  return null;
}
