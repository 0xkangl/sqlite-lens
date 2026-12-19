import { useId } from "react";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { t } from "../i18n";
import { CURRENT_PRODUCT, PRODUCTS, type Product } from "../libs/products";

export function ProductLink({ product }: { product: Product }) {
  const current = product.key === CURRENT_PRODUCT;
  return (
    <a
      href={current ? "/" : product.href}
      rel="noreferrer"
      aria-current={current ? "true" : undefined}
      className="flex gap-3 border-l-2 border-transparent bg-bg-plate px-3.5 py-3 text-sm focus-visible:outline-offset-[-2px] hover:border-signal-accent hover:bg-bg-readout"
    >
      <product.icon aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-signal-accent" />
      <span className="flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold text-fg-primary">
          <span>
            {t(`products.${product.key}.name`)}{" "}
            {current ? <small className="text-signal-accent">{t("products.current")}</small> : "↗"}
          </span>
          <span className="font-mono text-xs font-normal text-fg-muted">
            {t(`products.${product.key}.label`)}
          </span>
        </span>
        <span className="mt-1 block text-[0.8125rem] leading-5 text-fg-secondary">
          {t(`products.${product.key}.description`)}
        </span>
      </span>
    </a>
  );
}

export function ProductMenu() {
  const id = useId();
  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        className="flex shrink-0 cursor-pointer items-center gap-1.5 border-r border-border-grid px-3 text-[0.8125rem] font-medium text-fg-secondary hover:bg-bg-readout hover:text-fg-primary"
      >
        <LayoutGrid size={15} aria-hidden="true" />
        <span className="sm:hidden sr-only">{t("products.accessible")}</span>
        <span className="hidden sm:inline">{t("products.menu")}</span>
        <ChevronDown size={13} aria-hidden="true" className="hidden sm:block" />
      </button>
      <div
        id={id}
        popover="auto"
        className="fixed inset-auto top-11 left-2 m-0 max-h-[calc(100dvh-4rem)] w-[min(24rem,calc(100vw-1rem))] divide-y divide-border-grid overflow-auto rounded-b border border-border-grid bg-bg-plate shadow-lg sm:left-[max(7rem,calc(50vw-33rem))]"
      >
        {PRODUCTS.map((product) => (
          <ProductLink key={product.key} product={product} />
        ))}
      </div>
    </>
  );
}

export function ProductFooter() {
  return (
    <nav
      aria-label={t("products.heading")}
      className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-[1.375rem] gap-y-3 border-b border-border-grid px-4 py-6 text-[0.8125rem] text-fg-primary min-[60rem]:justify-start"
    >
      <strong className="w-full text-center min-[60rem]:w-auto">{t("products.heading")}</strong>
      {PRODUCTS.map(({ key, href }) =>
        key === CURRENT_PRODUCT ? (
          <span key={key} aria-current="true">
            {t(`products.${key}.name`)}
          </span>
        ) : (
          <a
            key={key}
            href={href}
            rel="noreferrer"
            className="hover:text-signal-accent focus-visible:text-signal-accent"
          >
            {t(`products.${key}.name`)}
            {key === "preflight" || key === "tabs" ? ` (${t(`products.${key}.label`)})` : ""} ↗
          </a>
        ),
      )}
      <a
        href="https://omnikit.run/"
        rel="noreferrer"
        className="w-full text-center text-fg-muted hover:text-signal-accent focus-visible:text-signal-accent min-[60rem]:ml-auto min-[60rem]:w-auto"
      >
        {t("products.attribution")} ↗
      </a>
    </nav>
  );
}
