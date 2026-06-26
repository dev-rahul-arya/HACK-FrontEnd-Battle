import { AppLink } from '@/components/ui/AppLink';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface FooterLink {
  label: string;
  href: string;
}

// In-page sections use real `#` anchors; everything else points at an app path
// that has no content yet, so it routes to the custom 404.
const FOOTER_COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Customers', href: '#customers' },
      { label: 'Integrations', href: '/integrations' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Docs', href: '/docs' },
      { label: 'API reference', href: '/api' },
      { label: 'Status', href: '/status' },
      { label: 'Security', href: '/security' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-surface/40">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            The AI-native platform for production data automation.
          </p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <h2 className="font-mono text-sm font-semibold text-ink">
              {col.heading}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-muted">
              {col.links.map((link) => (
                <li key={link.label}>
                  <AppLink
                    href={link.href}
                    className="inline-block rounded transition-colors duration-150 hover:text-ink"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line/60">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-sm text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Arctic, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <p className="font-mono text-xs">Built for Frontend Battle.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
