import { SiteHeader } from "@/components/site-header";
import { departments, site, visitSteps } from "@/lib/site";

const contact = [
  { label: "Phone", value: site.phone },
  { label: "Email", value: site.email },
  { label: "Address", value: site.address },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <section className="bg-surface">
          <div className="container-page py-14 md:py-20 lg:py-28">
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl">
              Care for you and your family, close to home
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Find the right department, prepare for your visit and get in touch
              with our team.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="flex min-h-12 items-center justify-center rounded-lg bg-brand px-6 font-semibold text-on-brand hover:opacity-90"
              >
                Contact us
              </a>
              <a
                href="#departments"
                className="flex min-h-12 items-center justify-center rounded-lg border border-line bg-background px-6 font-semibold hover:border-brand"
              >
                View departments
              </a>
            </div>
          </div>
        </section>

        <section id="departments" className="container-page py-14 lg:py-20">
          <h2 className="text-3xl font-bold tracking-tight">Departments</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {departments.map((item) => (
              <li key={item.name} className="rounded-xl border border-line p-6">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="visit" className="below-fold bg-surface">
          <div className="container-page py-14 lg:py-20">
            <h2 className="text-3xl font-bold tracking-tight">Your visit</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {visitSteps.map((step, index) => (
                <li key={step.title}>
                  <h3 className="text-lg font-semibold">
                    <span className="text-brand">{index + 1}.</span> {step.title}
                  </h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="below-fold container-page py-14 lg:py-20">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {contact.map((item) => (
              <div key={item.label}>
                <dt className="text-muted">{item.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer className="border-t border-line">
        <p className="container-page py-6 text-muted">{site.name}</p>
      </footer>
    </>
  );
}
