import { MobileMenu } from "@/components/mobile-menu";
import { navLinks, site } from "@/lib/site";

const links = navLinks.map((link) => (
  <a
    key={link.href}
    href={link.href}
    className="flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-surface"
  >
    {link.label}
  </a>
));

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-h-11 items-center text-lg font-bold text-brand">
          {site.name}
        </a>
        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {links}
        </nav>
        <MobileMenu>{links}</MobileMenu>
      </div>
    </header>
  );
}
