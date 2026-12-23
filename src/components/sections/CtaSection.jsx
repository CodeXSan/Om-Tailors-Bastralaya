import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CTA_CONTENT } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";
import SectionEyebrow from "../ui/SectionEyebrow";

function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container-wide relative z-10 flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <SectionEyebrow light>{CTA_CONTENT.eyebrow}</SectionEyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {CTA_CONTENT.title}
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-white/75">
            {CTA_CONTENT.description}
          </p>
        </div>
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-cream shrink-0"
        >
          <MessageCircle size={17} />
          {CTA_CONTENT.ctaLabel}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export default CtaSection;
