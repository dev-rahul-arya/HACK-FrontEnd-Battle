import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#customers', label: 'Customers' },
];

/**
 * Scaffold navbar. Mobile menu + scroll-state styling land in the post-resume
 * build pass; the structure and a11y landmarks are in place now.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-mystic-mint/60 bg-arctic-powder/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="container-page flex h-16 items-center justify-between gap-6"
      >
        <a href="#top" className="rounded-lg" aria-label="Arctic home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 text-sm text-noir-500 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors duration-150 hover:text-oceanic-noir"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button as="a" href="#" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Sign in
          </Button>
          <Button as="a" href="#pricing" variant="primary" size="sm">
            Get started
          </Button>
        </div>
      </nav>
    </header>
  );
}
