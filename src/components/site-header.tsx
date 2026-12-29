import { navLinks, site } from "@/lib/site";

const linkClass =
  "flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-surface";

// The mobile menu is a native <details>, so it needs no client-side JavaScript.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-h-11 items-center text-lg font-bold text-brand">
          {site.name}
        </a>

        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <details className="md:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-line px-4 font-medium [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-line bg-background px-2 py-2 shadow-lg"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
