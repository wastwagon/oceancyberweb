import { marqueeTags } from "@/lib/startup-agency/content";

function MarqueeRow({
  reverse = false,
  variant,
}: {
  reverse?: boolean;
  variant: "dark" | "primary";
}) {
  const isPrimary = variant === "primary";

  return (
    <div
      className={
        isPrimary
          ? "relative overflow-hidden bg-sa-primary py-2.5"
          : "relative overflow-hidden py-2.5"
      }
    >
      <div
        className={`flex w-max gap-6 px-4 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] md:gap-8 md:px-5 md:text-xs ${
          reverse ? "animate-sa-marquee-reverse" : "animate-sa-marquee"
        } ${isPrimary ? "text-black" : "text-white/85"}`}
      >
        {[0, 1].map((copy) =>
          marqueeTags.map((t) => (
            <span
              key={`${variant}-${copy}-${t}`}
              className="flex items-center whitespace-nowrap"
              aria-hidden={copy === 1}
            >
              {t}
              <span
                className={`mx-4 inline-block h-1 w-1 rounded-full md:mx-5 ${
                  isPrimary ? "bg-black/70" : "bg-sa-primary"
                }`}
              />
            </span>
          )),
        )}
      </div>
    </div>
  );
}

export function SaMarqueeSection() {
  return (
    <section
      id="highlights"
      className="hidden overflow-hidden bg-sa-bg py-4 md:block md:py-6"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-2 md:gap-3">
        <MarqueeRow variant="dark" />
        <MarqueeRow variant="primary" reverse />
      </div>
    </section>
  );
}
