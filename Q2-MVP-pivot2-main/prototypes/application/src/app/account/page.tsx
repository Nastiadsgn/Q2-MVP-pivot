'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { AccountSettings } from '@/components/settings/account-settings';

export default function AccountPage() {
  const { auth } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (auth.status !== 'authenticated') {
      router.push('/');
    }
  }, [auth.status, router]);

  if (auth.status !== 'authenticated') return null;

  return <AccountSettings />;
}
