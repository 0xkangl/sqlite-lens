import { t, tList } from "../../i18n";
import { CONTACT_EMAIL } from "../../libs/site";

function renderContactEmail(template: string) {
  const [before, after = ""] = template.split("{email}");
  return (
    <>
      {before}
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="font-mono text-signal-accent underline underline-offset-2"
      >
        {CONTACT_EMAIL}
      </a>
      {after}
    </>
  );
}

export default function TermsPage() {
  const navItems = [
    { id: "overview", label: t("terms.overviewTitle") },
    { id: "acceptance", label: t("terms.acceptanceTitle") },
    { id: "services", label: t("terms.servicesTitle") },
    { id: "responsibility", label: t("terms.responsibilityTitle") },
    { id: "conduct", label: t("terms.conductTitle") },
    { id: "ip", label: t("terms.ipTitle") },
    { id: "disclaimer", label: t("terms.disclaimerTitle") },
    { id: "changes", label: t("terms.changesTitle") },
    { id: "contact", label: t("terms.contactTitle") },
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-5">
      <header className="mb-4">
        <h1 className="text-[1.5rem] font-semibold tracking-[-0.025em] text-fg-primary">
          {t("terms.title")}
        </h1>
        <p className="mt-0.5 font-mono text-[0.8125rem] text-fg-muted">
          {t("terms.lastUpdated")}
        </p>
      </header>

      <div className="machined-frame grid grid-cols-1 gap-px bg-border-grid lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="bg-bg-rail p-3">
          <nav
            aria-label="Sections"
            className="flex flex-wrap gap-1 lg:sticky lg:top-16 lg:flex-col"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border-l-2 border-l-transparent px-2.5 py-1.5 text-[0.8125rem] font-medium text-fg-secondary transition-[background-color,border-color,color] duration-100 hover:border-l-signal-accent hover:bg-bg-readout hover:text-fg-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="bg-bg-readout px-5 py-6 break-words sm:px-8">
          <div className="divide-y divide-border-grid">
            <section id="overview" className="scroll-mt-16 pb-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.overviewTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.overviewP1")}</p>
                <p>{t("terms.overviewP2")}</p>
              </div>
            </section>

            <section id="acceptance" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.acceptanceTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.acceptanceP1")}</p>
                <p>{t("terms.acceptanceP2")}</p>
              </div>
            </section>

            <section id="services" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.servicesTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.servicesP1")}</p>
                <ul className="ml-5 list-disc space-y-1.5">
                  {tList("terms.servicesList1").map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p>{t("terms.servicesP2")}</p>
              </div>
            </section>

            <section id="responsibility" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.responsibilityTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.responsibilityP1")}</p>
                <p>{t("terms.responsibilityP2")}</p>
              </div>
            </section>

            <section id="conduct" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.conductTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.conductP1")}</p>
                <ul className="ml-5 list-disc space-y-1.5">
                  {tList("terms.conductList1").map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p>{t("terms.conductP2")}</p>
              </div>
            </section>

            <section id="ip" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.ipTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.ipP1")}</p>
                <p>{t("terms.ipP2")}</p>
              </div>
            </section>

            <section id="disclaimer" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.disclaimerTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.disclaimerP1")}</p>
                <p>{t("terms.disclaimerP2")}</p>
                <p>{t("terms.disclaimerP3")}</p>
              </div>
            </section>

            <section id="changes" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.changesTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("terms.changesP1")}</p>
              </div>
            </section>

            <section id="contact" className="scroll-mt-16 pt-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("terms.contactTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{renderContactEmail(t("terms.contactP1"))}</p>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
