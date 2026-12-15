import type { Metadata } from 'next';
import BalanceForm from './BalanceForm';
import './balance.css';

/** Teacher Ale's end-of-year review for his own students (Ale, 2026-12-15). Free, no account, never indexed. */
export const metadata: Metadata = {
  title: 'Balance 2026 · Teacher Ale',
  description: 'Tu balance del año en español con Teacher Ale: cómo te sentiste, qué te gustó y qué querés para 2027.',
  robots: { index: false, follow: false },
};

export default function Balance2026Page() {
  return <BalanceForm />;
}
