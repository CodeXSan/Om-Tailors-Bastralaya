import { ArrowUpRight, Baby, Ruler, Scissors, Sparkles } from "lucide-react";
import { SITE } from "../../constants/siteConfig";

const ICON_MAP = {
  scissors: Scissors,
  sparkles: Sparkles,
  ruler: Ruler,
  baby: Baby,
};

function ServiceCard({ service, ctaLabel }) {
  const Icon = ICON_MAP[service.icon] || Scissors;

  return (
    <article className="service-card group">
      <div className="service-image">
        <img src={service.image} alt={service.title} loading="lazy" />
        <span className="service-number">{service.number}</span>
      </div>
      <div className="p-6">
        <div className="service-icon">
          <Icon />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-white">
          {service.title}
        </h3>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-stone-300">
          {service.description}
        </p>
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="service-link mt-5"
        >
          {ctaLabel}
          <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}

export default ServiceCard;
