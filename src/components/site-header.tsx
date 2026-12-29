import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { navLinks, site, telHref } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-white">
      <div className="page flex h-18 items-center justify-between gap-6">
        <a href="#top" className="flex min-h-11 items-center">
          <Logo />
        </a>
        <nav aria-label="Main" className="flex items-center gap-7 font-bold max-lg:hidden">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <a href={telHref(site.bookingPhone)} className="button bg-green text-white">
            Book a visit
          </a>
        </nav>
        <MobileMenu>
          <nav aria-label="Mobile" className="flex flex-1 flex-col px-6 pb-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="py-2 text-[clamp(2rem,6.5svh,3rem)] font-bold leading-tight tracking-[-0.03em]">
                {link.label}
              </a>
            ))}
            <a href={telHref(site.bookingPhone)} className="button mt-auto bg-pink text-green">
              Book a visit
            </a>
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
