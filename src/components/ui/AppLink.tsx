import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { navigate } from '@/lib/router';

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/**
 * Anchor that keeps in-page (`#`) and external links as plain navigation, but
 * intercepts internal app paths ("/...") to route via the History API so
 * unknown routes render the custom 404 without a full page reload.
 */
export function AppLink({ href, children, onClick, ...props }: AppLinkProps) {
  const isAppPath = href.startsWith('/');

  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (isAppPath && !event.defaultPrevented) {
          event.preventDefault();
          navigate(href);
        }
      }}
      {...props}
    >
      {children}
    </a>
  );
}
