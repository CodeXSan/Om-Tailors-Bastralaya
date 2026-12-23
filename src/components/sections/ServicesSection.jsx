import { SERVICES_CONTENT } from "../../constants/content";
import SectionEyebrow from "../ui/SectionEyebrow";
import ServiceCard from "../ui/ServiceCard";

function ServicesSection() {
  return (
    <section id="services" className="section-pad bg-[#211b18]">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow centered>{SERVICES_CONTENT.eyebrow}</SectionEyebrow>
          <h2 className="section-title mt-5">{SERVICES_CONTENT.title}</h2>
          <p className="mt-5 leading-7 text-stone-300">
            {SERVICES_CONTENT.description}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES_CONTENT.items.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              ctaLabel={SERVICES_CONTENT.ctaLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
