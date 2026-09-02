import { navigationItems, siteConfig } from '@/content/site-content';

export function SiteFooter() {
  return (
    <footer data-reveal className="relative overflow-hidden bg-[#102b27] px-5 pb-10 pt-16 text-[#f5f0e7] md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.35fr_0.65fr_0.65fr]">
          <div data-reveal="left">
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full border border-white/25 text-sm">L</span><span className="text-sm uppercase tracking-[0.2em]">{siteConfig.name}</span></div>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">Psihoterapie pentru adulți, într-un cadru clar, confidențial și atent la ritmul fiecărei persoane.</p>
          </div>
          <div data-reveal="up" data-delay="1">
            <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Contact</p>
            <a href={`mailto:${siteConfig.email}`} className="mt-5 block text-sm text-white/70 hover:text-white">{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phoneHref}`} className="mt-3 block text-sm text-white/70 hover:text-white">{siteConfig.phone}</a>
          </div>
          <div data-reveal="up" data-delay="2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#cbb991]">Explorează</p>
            <nav className="mt-4 grid" aria-label="Navigație secundară">
              {navigationItems.map((item) => <a key={item.href} href={item.href} className="footer-link">{item.label}</a>)}
            </nav>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-[11px] leading-5 text-white/62 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {siteConfig.name}. Toate drepturile rezervate.</p>
          <p className="max-w-xl md:text-right">Acest site nu oferă servicii de urgență. Dacă ești în pericol imediat, apelează 112 sau mergi la cea mai apropiată unitate de primiri urgențe.</p>
        </div>
        <p className="footer-wordmark" aria-hidden="true">LUMINA</p>
      </div>
    </footer>
  );
}
