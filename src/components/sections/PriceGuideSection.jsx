import { ArrowUpRight, Ruler, Scissors } from "lucide-react";
import { PRICE_GUIDE_CONTENT } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";
import SectionEyebrow from "../ui/SectionEyebrow";

function PriceGuideSection() {
  return (
    <section id="prices" className="section-pad">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <SectionEyebrow>{PRICE_GUIDE_CONTENT.eyebrow}</SectionEyebrow>
          <h2 className="section-title mt-5">{PRICE_GUIDE_CONTENT.title}</h2>
          <p className="mt-5 leading-7 text-stone-300">
            {PRICE_GUIDE_CONTENT.description}
          </p>
          <div className="mt-7 flex items-center gap-3 text-sm text-amber-200">
            <Ruler size={18} />
            <span>{PRICE_GUIDE_CONTENT.footnote}</span>
          </div>
        </div>

        <div className="price-panel">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.2em] text-saffron">
                {PRICE_GUIDE_CONTENT.panelBrand}
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                {PRICE_GUIDE_CONTENT.title}
              </h3>
            </div>
            <Scissors className="text-saffron" size={30} />
          </div>

          <div className="mt-5">
            {PRICE_GUIDE_CONTENT.items.map((row) => (
              <div key={row.service} className="price-row">
                <span>{row.service}</span>
                <strong>{row.price}</strong>
              </div>
            ))}
          </div>

          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-7 w-full justify-center"
          >
            {PRICE_GUIDE_CONTENT.ctaLabel}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default PriceGuideSection;
