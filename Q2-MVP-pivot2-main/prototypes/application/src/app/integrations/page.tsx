'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { mockIntegrations } from '@/lib/mock-data';
import type { Integration } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const ICON_COLORS: Record<string, string> = {
  slack: 'bg-[#4A154B]',
  tableau: 'bg-blue-600',
  snowflake: 'bg-sky-500',
};

function SlackIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.27 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.163 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.163 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.163 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.27a2.527 2.527 0 0 1-2.52-2.523 2.527 2.527 0 0 1 2.52-2.52h6.315A2.528 2.528 0 0 1 24 15.163a2.528 2.528 0 0 1-2.522 2.523h-6.315z" />
    </svg>
  );
}

function IntegrationIcon({ icon, disabled }: { icon: string; disabled?: boolean }) {
  if (icon === 'slack' && !disabled) {
    return (
      <div className="h-14 w-14 rounded-xl bg-[#4A154B] flex items-center justify-center shrink-0">
        <SlackIcon className="h-7 w-7 text-white" />
      </div>
    );
  }

  return (
    <div
      className={`h-14 w-14 rounded-xl ${
        disabled ? 'bg-muted text-muted-foreground' : (ICON_COLORS[icon] ?? 'bg-gray-500') + ' text-white'
      } flex items-center justify-center text-xl font-bold shrink-0`}
    >
      {icon[0].toUpperCase()}
    </div>
  );
}

function IntegrationCard({ integration }: { integration: Integration }) {
  const isConnected = integration.status === 'connected';
  const isAvailable = integration.status === 'available';
  const isComingSoon = integration.status === 'coming_soon';

  return (
    <div
      className={`flex items-center gap-5 rounded-xl border bg-card px-6 py-5 ${
        isComingSoon ? 'opacity-60' : ''
      }`}
    >
      <IntegrationIcon icon={integration.icon} disabled={isComingSoon} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-base font-semibold">{integration.name}</p>
          {isConnected && (
            <Badge className="bg-green-500/10 text-green-600 border-transparent">
              Connected
            </Badge>
          )}
          {isComingSoon && (
            <Badge variant="secondary">Coming soon</Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-0.5">
          {integration.description}
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {isConnected && (
          <Button variant="outline" size="sm">
            Disconnect
          </Button>
        )}
        {isAvailable && (
          <Button size="sm" className="gap-1.5">
            <ExternalLink className="h-3.5 w-3.5" />
            Connect to {integration.platform}
          </Button>
        )}
      </div>
    </div>
  );
}

export default function IntegrationsPage() {
  const { auth } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (auth.status !== 'authenticated') router.push('/');
  }, [auth.status, router]);

  if (auth.status !== 'authenticated') return null;

  return (
    <div className="p-6 space-y-4">
      {mockIntegrations.map((integration) => (
        <IntegrationCard key={integration.id} integration={integration} />
      ))}
    </div>
  );
}
