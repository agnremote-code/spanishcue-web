'use client';
// The game runs only in the browser: see app/client-only/GameLoading.tsx.
import dynamic from 'next/dynamic';
import GameLoading from '../client-only/GameLoading';

export default dynamic(() => import('./NocheviejaGame'), { ssr: false, loading: () => <GameLoading title="Nochevieja: la cuenta atrás a 2027" /> });
