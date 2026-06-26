import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { FeatureShowcase } from '@/components/sections/FeatureShowcase';
import { Pricing } from '@/components/sections/Pricing';
import { SocialProof } from '@/components/sections/SocialProof';
import { NotFound } from '@/components/sections/NotFound';
import { Auth } from '@/components/sections/Auth';
import { BackToTop } from '@/components/ui/BackToTop';
import { usePathname } from '@/lib/router';

export default function App() {
  const pathname = usePathname();

  if (pathname === '/auth') {
    return <Auth />;
  }

  // Any other non-root path has no content → custom 404.
  if (pathname !== '/') {
    return <NotFound />;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-lg bg-oceanic-noir px-4 py-2 text-arctic-powder focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <FeatureShowcase />
        <Pricing />
        <SocialProof />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
