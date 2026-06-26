import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { navigate } from '@/lib/router';

/** Custom 404 — on-brand, accessible, with a route back home. */
export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-20 text-center">
      <div className="animate-fade-rise">
        <a href="/" onClick={(e) => (e.preventDefault(), navigate('/'))}>
          <Logo className="justify-center" />
        </a>

        <p className="mt-12 font-mono text-7xl font-semibold tracking-tight text-deep-saffron sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-mono text-2xl font-semibold sm:text-3xl">
          This page hasn’t shipped yet.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-muted">
          The page you’re looking for doesn’t exist or has moved. Let’s get you
          back to something that works.
        </p>

        <div className="mt-8 flex justify-center">
          <Button as="button" variant="primary" size="lg" onClick={() => navigate('/')}>
            <Icon name="chevron-left" size={16} />
            Back to home
          </Button>
        </div>
      </div>
    </main>
  );
}
