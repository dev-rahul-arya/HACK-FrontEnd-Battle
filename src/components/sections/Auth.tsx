import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { navigate } from '@/lib/router';

type Mode = 'signin' | 'signup';

function initialMode(): Mode {
  if (typeof window === 'undefined') return 'signin';
  return new URLSearchParams(window.location.search).get('mode') === 'signup'
    ? 'signup'
    : 'signin';
}

/**
 * Dummy authentication screen. A single pill toggles between Sign in and Sign
 * up in place — no separate routes/pages. Submission is inert (demo only) and
 * just returns to the landing page.
 */
export function Auth() {
  const [mode, setMode] = useState<Mode>(initialMode);
  const isSignup = mode === 'signup';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate('/'); // demo: pretend success and go home
  };

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-6 py-16 text-ink">
      <div className="w-full max-w-md">
        <a
          href="/"
          onClick={(e) => (e.preventDefault(), navigate('/'))}
          className="inline-flex"
          aria-label="Arctic home"
        >
          <Logo />
        </a>

        <div className="mt-8 rounded-card border border-line bg-surface p-8 shadow-card">
          <h1 className="font-mono text-2xl font-semibold tracking-tight">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            {isSignup
              ? 'Start automating your data in minutes.'
              : 'Sign in to continue to your workspace.'}
          </p>

          {/* Single pill toggle */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="mt-6 grid grid-cols-2 gap-1 rounded-pill border border-line bg-canvas p-1"
          >
            {(['signin', 'signup'] as Mode[]).map((m) => {
              const active = m === mode;
              return (
                <button
                  key={m}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setMode(m)}
                  className={`min-h-9 rounded-pill py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-deep-saffron text-oceanic-noir'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {m === 'signin' ? 'Sign in' : 'Sign up'}
                </button>
              );
            })}
          </div>

          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            {isSignup && (
              <Field label="Full name" type="text" name="name" autoComplete="name" />
            )}
            <Field
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              required
            />
            <Field
              label="Password"
              type="password"
              name="password"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              required
            />

            <Button as="button" type="submit" variant="primary" size="lg" className="mt-2 w-full">
              {isSignup ? 'Create account' : 'Sign in'}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-ink-muted">
          {isSignup ? 'Already have an account? ' : 'New to Arctic? '}
          <button
            type="button"
            onClick={() => setMode(isSignup ? 'signin' : 'signup')}
            className="font-medium text-deep-saffron hover:underline"
          >
            {isSignup ? 'Sign in' : 'Create one'}
          </button>
        </p>
      </div>
    </main>
  );
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

function Field({ label, name, ...props }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-ink">{label}</span>
      <input
        name={name}
        {...props}
        className="min-h-11 rounded-xl border border-line bg-canvas px-3.5 text-ink outline-none transition-colors duration-150 placeholder:text-ink-muted focus-visible:border-deep-saffron"
      />
    </label>
  );
}
