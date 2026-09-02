import { ArrowUpRight } from 'lucide-react';
import { navigationItems, siteConfig } from '@/content/site-content';

export function SiteHeader() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 md:px-10 lg:px-16">
        <a href="#acasa" className="group flex items-center gap-3" aria-label={`${siteConfig.name} Psihologie — Acasă`}>
          <span className="logo-mark grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-sm text-white backdrop-blur-md transition group-hover:bg-white/20">L</span>
          <span className="logo-type text-[13px] font-medium uppercase tracking-[0.2em] text-white">{siteConfig.name}</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigație principală">
          {navigationItems.map((item) => <a key={item.href} href={item.href} className="nav-link">{item.label}</a>)}
        </nav>
        <a href="#programare" className="header-cta inline-flex items-center gap-2 rounded-full bg-[#f3eee5] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#173c35] transition hover:bg-white">
          <span className="hidden sm:inline">Programează o discuție</span><span className="sm:hidden">Programare</span>
          <ArrowUpRight size={15} strokeWidth={1.7} />
        </a>
      </div>
    </header>
  );
}
