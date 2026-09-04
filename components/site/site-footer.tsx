import { navigationItems, siteConfig } from '@/content/site-content';

export function SiteFooter() {
  return (
    <footer data-reveal data-header-tone="deep" className="relative overflow-hidden bg-[#102b27] px-5 pb-10 pt-16 text-[#f5f0e7] md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.35fr_0.8fr_0.65fr]">
          <div data-reveal="left">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-white/25 text-sm" aria-hidden="true">L</span>
              <span className="text-sm uppercase tracking-[0.2em]">{siteConfig.name}</span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/72">Psihoterapie pentru adulți, într-un cadru clar, confidențial și atent la ritmul fiecărei persoane.</p>
          </div>

          <div data-reveal="up" data-delay="1">
            <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Contact</p>
            <address className="mt-5 grid gap-3 not-italic text-sm leading-6 text-white/72">
              <a href={`mailto:${siteConfig.email}`} className="w-fit hover:text-white">{siteConfig.email}</a>
              <a href={`tel:${siteConfig.phoneHref}`} className="w-fit hover:text-white">{siteConfig.phone}</a>
              <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer noopener" className="w-fit hover:text-white">
                {siteConfig.address.join(', ')}
                <span className="sr-only"> (se deschide harta într-o filă nouă)</span>
              </a>
              <span className="text-white/62">{siteConfig.hours}</span>
            </address>
          </div>

          <div data-reveal="up" data-delay="2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Explorează</p>
            <nav className="mt-4 grid" aria-label="Navigație secundară">
              {navigationItems.map((item) => <a key={item.href} href={item.href} className="footer-link">{item.label}</a>)}
            </nav>
          </div>
        </div>

        {/* Informația de urgență este cea mai importantă de pe pagină pentru cineva
            aflat în criză, așa că nu mai stă în subsolul subsolului. */}
        <p className="footer-emergency">
          Acest site nu oferă servicii de urgență. Dacă ești în pericol imediat, sună la{' '}
          <a href="tel:112">112</a> sau mergi la cea mai apropiată unitate de primiri urgențe.
        </p>

        <p className="pt-6 text-[12px] leading-5 text-white/70">© 2026 {siteConfig.name}. Toate drepturile rezervate.</p>
        <p className="footer-wordmark" aria-hidden="true">LUMINA</p>
      </div>
    </footer>
  );
}
