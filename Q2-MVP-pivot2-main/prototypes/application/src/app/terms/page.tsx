'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { strings } from '@/lib/strings';
import { Button } from '@/components/ui/button';

export default function TermsOfServicePage() {
  return (
    <div className="container max-w-3xl py-12 pl-6 pr-0">
      {/* Back navigation */}
      <Link href="/">
        <Button variant="ghost" size="sm" className="gap-2 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </Link>

      {/* Title */}
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        {strings.termsOfService.title}
      </h1>
      
      {/* Last updated */}
      <p className="text-sm text-muted-foreground mb-8">
        {strings.termsOfService.lastUpdated}
      </p>

      {/* Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        {strings.termsOfService.content.split('\n\n').map((paragraph, index) => (
          <p key={index} className="text-muted-foreground mb-4 whitespace-pre-wrap">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
