import { Logo } from "@/components/logo";
import { Words } from "@/components/words";
import { directionsHref, floors, navLinks, site, telHref } from "@/lib/site";

const stagger = (index: number) => ({ "--d": `${120 + index * 60}ms` }) as React.CSSProperties;

const CELL = 32;
const rows = [0.3, 0.5, 0.72, 0.92];

// Rows of crosses that grow until they join up into the footer.
function CrossEdge() {
  return (
    <svg aria-hidden className="block h-32 w-full text-green" fill="currentColor">
      <pattern id="cross-edge" width={CELL} height={CELL * rows.length} patternUnits="userSpaceOnUse">
        {rows.map((size, row) => {
          const length = CELL * size;
          const width = length * (0.36 + 0.4 * size);
          const x = CELL / 2;
          const y = CELL * (row + 0.5);
          return (
            <path
              key={size}
              d={`M${x - length / 2} ${y - width / 2}h${length}v${width}h${-length}zM${x - width / 2} ${y - length / 2}h${width}v${length}h${-width}z`}
            />
          );
        })}
      </pattern>
      <rect width="100%" height="100%" fill="url(#cross-edge)" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-white">
      <CrossEdge />
      <div className="-mt-px bg-green text-white">
        <div className="page grid gap-x-8 gap-y-10 pb-12 pt-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div data-reveal>
            <Logo />
            <address className="glide mt-5 not-italic leading-relaxed">
              {site.address.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="nav-link glide font-bold underline">
              Get directions
            </a>
          </div>
          <nav data-reveal aria-label="Footer">
            <h2 className="mb-2 font-bold text-pink">
              <Words>Hospital</Words>
            </h2>
            {navLinks.map((link, index) => (
              <a key={link.href} href={link.href} className="nav-link glide flex" style={stagger(index)}>
                {link.label}
              </a>
            ))}
          </nav>
          <div data-reveal>
            <h2 className="mb-2 font-bold text-pink">
              <Words>Floors</Words>
            </h2>
            <ul>
              {floors.map((floor, index) => (
                <li key={floor.level} style={stagger(index)} className="glide flex min-h-11 items-center gap-3">
                  <span className="w-3 font-bold">{floor.level}</span>
                  {floor.name}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2 className="mb-2 font-bold text-pink">
              <Words>Emergency, 24 hours</Words>
            </h2>
            <a href={telHref(site.emergencyPhone)} className="nav-link glide whitespace-nowrap text-2xl font-bold">
              {site.emergencyPhone}
            </a>
            <h2 className="mb-2 mt-5 font-bold text-pink">
              <Words>Appointments</Words>
            </h2>
            <a href={telHref(site.bookingPhone)} className="nav-link glide whitespace-nowrap text-2xl font-bold">
              {site.bookingPhone}
            </a>
            <a href={`mailto:${site.email}`} className="nav-link glide mt-2 flex">
              {site.email}
            </a>
          </div>
        </div>
        <div data-reveal className="page flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-[0.95rem]">
          <p className="glide">© {site.name}</p>
          <p className="glide">Photos from Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
