'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { LandingPage } from '@/components/landing/landing-page';

export default function Home() {
  const { auth } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (auth.status === 'authenticated') {
      router.replace('/projects');
    }
  }, [auth.status, router]);

  if (auth.status === 'authenticated') return null;

  return <LandingPage />;
}
