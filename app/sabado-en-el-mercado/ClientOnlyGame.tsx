'use client';
// The game runs only in the browser: see app/client-only/GameLoading.tsx.
import dynamic from 'next/dynamic';
import GameLoading from '../client-only/GameLoading';

export default dynamic(() => import('./MercadoGame'), { ssr: false, loading: () => <GameLoading title="Mercado Central de Almadena" /> });
