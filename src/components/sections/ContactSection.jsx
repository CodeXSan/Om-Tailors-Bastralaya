import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { CONTACT_CONTENT } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";
import SectionEyebrow from "../ui/SectionEyebrow";

function ContactSection() {
  return (
    <section id="contact" className="section-pad">
      <div className="container-wide">
        <div className="max-w-2xl">
          <SectionEyebrow>{CONTACT_CONTENT.eyebrow}</SectionEyebrow>
          <h2 className="section-title mt-5">{CONTACT_CONTENT.title}</h2>
          <p className="mt-5 leading-7 text-stone-300">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a href={`tel:${SITE.phone}`} className="contact-card">
              <span className="contact-icon">
                <Phone size={20} />
              </span>
              <span>
                <small>{CONTACT_CONTENT.phoneLabel}</small>
                <strong>{SITE.phoneDisplay}</strong>
              </span>
              <ArrowUpRight className="ml-auto" size={17} />
            </a>

            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">
                <MapPin size={20} />
              </span>
              <span>
                <small>{CONTACT_CONTENT.locationLabel}</small>
                <strong>{SITE.address}</strong>
              </span>
              <ArrowUpRight className="ml-auto shrink-0" size={17} />
            </a>

            <div className="contact-card">
              <span className="contact-icon">
                <Clock size={20} />
              </span>
              <span>
                <small>{CONTACT_CONTENT.hoursLabel}</small>
                <strong>{CONTACT_CONTENT.hours}</strong>
              </span>
            </div>
          </div>

          <div className="map-panel">
            <iframe
              title={`${SITE.name} location map`}
              src={SITE.mapsEmbedUrl}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="map-button"
            >
              <MapPin size={16} />
              {CONTACT_CONTENT.mapButton}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
