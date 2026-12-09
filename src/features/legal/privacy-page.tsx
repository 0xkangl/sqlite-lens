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

export default function PrivacyPage() {
  const navItems = [
    { id: "storage-matrix", label: t("privacy.storageMatrixTitle") },
    { id: "privacy-statement", label: t("privacy.privacyStatementTitle") },
    { id: "info-collect", label: t("privacy.infoCollectTitle") },
    { id: "info-use", label: t("privacy.infoUseTitle") },
    { id: "cookies", label: t("privacy.cookiesTitle") },
    { id: "hosting", label: t("privacy.hostingTitle") },
    { id: "data-security", label: t("privacy.dataSecurityTitle") },
    { id: "your-rights", label: t("privacy.yourRightsTitle") },
    { id: "data-retention", label: t("privacy.dataRetentionTitle") },
    { id: "children", label: t("privacy.childrenTitle") },
    { id: "changes", label: t("privacy.changesTitle") },
    { id: "contact", label: t("privacy.contactTitle") },
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-5">
      <header className="mb-4">
        <h1 className="text-[1.5rem] font-semibold tracking-[-0.025em] text-fg-primary">
          {t("privacy.title")}
        </h1>
        <p className="mt-0.5 font-mono text-[0.8125rem] text-fg-muted">
          {t("privacy.lastUpdated")}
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
            <section id="storage-matrix" className="scroll-mt-16 pb-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.storageMatrixTitle")}
              </h2>
              <div className="mt-3 overflow-x-auto border border-border-grid rounded-[3px]">
                <table className="w-full border-collapse text-left text-[0.8125rem]">
                  <thead className="bg-bg-rail text-fg-secondary">
                    <tr className="border-b border-border-grid">
                      <th className="px-3 py-2 font-semibold">{t("privacy.storageColKey")}</th>
                      <th className="px-3 py-2 font-semibold">{t("privacy.storageColLocation")}</th>
                      <th className="px-3 py-2 font-semibold">{t("privacy.storageColPurpose")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-grid text-fg-secondary">
                    <tr>
                      <td className="px-3 py-2 font-medium text-fg-primary">
                        {t("privacy.storageRow1Key")}
                      </td>
                      <td className="px-3 py-2">{t("privacy.storageRow1Loc")}</td>
                      <td className="px-3 py-2">{t("privacy.storageRow1Purpose")}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono text-fg-primary">
                        {t("privacy.storageRow2Key")}
                      </td>
                      <td className="px-3 py-2">{t("privacy.storageRow2Loc")}</td>
                      <td className="px-3 py-2">{t("privacy.storageRow2Purpose")}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono text-fg-primary">
                        {t("privacy.storageRow3Key")}
                      </td>
                      <td className="px-3 py-2 font-mono">{t("privacy.storageRow3Loc")}</td>
                      <td className="px-3 py-2">{t("privacy.storageRow3Purpose")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="privacy-statement" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.privacyStatementTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.privacyStatementP1")}</p>
                <p>{t("privacy.privacyStatementP2")}</p>
              </div>
            </section>

            <section id="info-collect" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.infoCollectTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.infoCollectP1")}</p>
                <ul className="ml-5 list-disc space-y-1.5">
                  {tList("privacy.infoCollectList1").map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className="border-l-2 border-signal-accent pl-3.5 text-fg-primary">
                  {t("privacy.infoCollectP2")}
                </p>
              </div>
            </section>

            <section id="info-use" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.infoUseTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.infoUseP1")}</p>
                <ul className="ml-5 list-disc space-y-1.5">
                  {tList("privacy.infoUseList1").map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p>{t("privacy.infoUseP2")}</p>
              </div>
            </section>

            <section id="cookies" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.cookiesTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.cookiesP1")}</p>
                <ul className="ml-5 list-disc space-y-1.5">
                  {tList("privacy.cookiesList1").map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p>{t("privacy.cookiesP2")}</p>
              </div>
            </section>

            <section id="hosting" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.hostingTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.hostingP1")}</p>
              </div>
            </section>

            <section id="data-security" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.dataSecurityTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.dataSecurityP1")}</p>
              </div>
            </section>

            <section id="your-rights" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.yourRightsTitle")}
              </h2>
              <div className="mt-2 space-y-2.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.yourRightsP1")}</p>
                <ul className="ml-5 list-disc space-y-1.5">
                  {tList("privacy.yourRightsList1").map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p>{t("privacy.yourRightsP2")}</p>
              </div>
            </section>

            <section id="data-retention" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.dataRetentionTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.dataRetentionP1")}</p>
              </div>
            </section>

            <section id="children" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.childrenTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.childrenP1")}</p>
              </div>
            </section>

            <section id="changes" className="scroll-mt-16 py-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.changesTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{t("privacy.changesP1")}</p>
              </div>
            </section>

            <section id="contact" className="scroll-mt-16 pt-6">
              <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
                {t("privacy.contactTitle")}
              </h2>
              <div className="mt-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
                <p>{renderContactEmail(t("privacy.contactP1"))}</p>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
