'use client';

import Link from 'next/link';
import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function LandingPage() {
  const { auth, setAuth, signIn } = useAppState();

  const isLoading = auth.status === 'authenticating';
  const hasError = auth.status === 'error';
  const mode = (auth.status === 'unauthenticated' || auth.status === 'error') ? auth.mode : 'signin';

  const toggleMode = () => {
    const newMode = mode === 'signin' ? 'signup' : 'signin';
    setAuth({ status: 'unauthenticated', mode: newMode });
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="flex flex-col items-center gap-6 max-w-md text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            {mode === 'signin' ? strings.landing.signInTitle : strings.landing.signUpTitle}
          </h1>

          <Button
            size="lg"
            onClick={() => signIn()}
            disabled={isLoading}
            className="w-full max-w-xs gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {strings.landing.continuing}
              </>
            ) : (
              <>
                <GitHubIcon className="h-5 w-5" />
                {strings.landing.continueWithGitHub}
              </>
            )}
          </Button>

          {hasError && (
            <p className="text-sm text-destructive">
              {strings.landing.authError}
            </p>
          )}

          <p className="text-sm text-muted-foreground">
            {mode === 'signin' ? strings.landing.switchToSignUp : strings.landing.switchToSignIn}{' '}
            <button
              onClick={toggleMode}
              className="text-primary hover:underline"
            >
              {mode === 'signin' ? strings.landing.signUpLink : strings.landing.signInLink}
            </button>
          </p>
        </div>
      </div>

      <div className="py-6 text-center">
        <p className="text-sm text-muted-foreground">
          {strings.landing.termsNotice}{' '}
          <Link
            href="/terms"
            className="text-primary hover:underline"
          >
            {strings.landing.termsOfServiceLink}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
