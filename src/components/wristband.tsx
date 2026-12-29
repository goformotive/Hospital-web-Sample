import { site, telHref } from "@/lib/site";

const vcard = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  `FN:${site.name}`,
  `ORG:${site.name}`,
  `TEL;TYPE=WORK:${site.bookingPhone}`,
  `TEL;TYPE=WORK:${site.emergencyPhone}`,
  `EMAIL:${site.email}`,
  `ADR;TYPE=WORK:;;${site.address.join(" ")};;;;`,
  "END:VCARD",
].join("\r\n");

export function Wristband() {
  return (
    <>
      <div data-reveal className="band-track">
        <div className="band">
          <dl>
            <div className="glide" style={{ "--d": "150ms" } as React.CSSProperties}>
              <dt>Emergency, 24 hours</dt>
              <dd>
                <a href={telHref(site.emergencyPhone)}>{site.emergencyPhone}</a>
              </dd>
            </div>
            <div className="glide" style={{ "--d": "260ms" } as React.CSSProperties}>
              <dt>Appointments</dt>
              <dd>
                <a href={telHref(site.bookingPhone)}>{site.bookingPhone}</a>
              </dd>
            </div>
            <div className="glide" style={{ "--d": "370ms" } as React.CSSProperties}>
              <dt>Visiting</dt>
              {site.visiting.map((line) => (
                <dd key={line}>{line}</dd>
              ))}
            </div>
            <div className="glide" style={{ "--d": "480ms" } as React.CSSProperties}>
              <dt>Address</dt>
              {site.address.map((line) => (
                <dd key={line}>{line}</dd>
              ))}
            </div>
          </dl>
          <div aria-hidden className="band-holes" />
        </div>
      </div>
      <div className="page mt-10 flex flex-col gap-3 sm:flex-row">
        <a className="button bg-green text-white" href={`data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`} download="hospital.vcf">
          Save to contacts
        </a>
        <a className="button border-2 border-green" href={`mailto:${site.email}`}>
          Email us
        </a>
      </div>
    </>
  );
}
