import { ArrowUpRight, Heart, Scissors } from "lucide-react";
import { HERO_CONTENT } from "../../constants/content";
import SectionEyebrow from "../ui/SectionEyebrow";

function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="container-wide relative grid min-h-[660px] items-center gap-12 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <div className="relative z-10 max-w-xl">
          <SectionEyebrow>{HERO_CONTENT.eyebrow}</SectionEyebrow>
          <h1 className="mt-6 whitespace-pre-line font-display text-5xl font-semibold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[4.35rem]">
            {HERO_CONTENT.title}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-stone-300 sm:text-lg">
            {HERO_CONTENT.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#services" className="btn-primary">
              {HERO_CONTENT.primaryCta}
              <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="btn-outline">
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>
          <div className="mt-12 flex items-center gap-3 border-t border-white/15 pt-6">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="avatar-dot">ॐ</span>
              <span className="avatar-dot avatar-two">
                <Scissors size={14} />
              </span>
              <span className="avatar-dot avatar-three">
                <Heart size={13} />
              </span>
            </div>
            <span className="text-xs font-medium tracking-wide text-stone-400">
              {HERO_CONTENT.trustLabel}
            </span>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[570px]">
          <div className="hero-photo-main">
            <img
              src={HERO_CONTENT.images.main.src}
              alt={HERO_CONTENT.images.main.alt}
            />
          </div>
          <div className="hero-photo-small">
            <img
              src={HERO_CONTENT.images.secondary.src}
              alt={HERO_CONTENT.images.secondary.alt}
            />
          </div>
          <div className="hero-seal" aria-hidden="true">
            <span>{HERO_CONTENT.seal.top}</span>
            <strong>{HERO_CONTENT.seal.main}</strong>
            <span>{HERO_CONTENT.seal.bottom}</span>
            <i>✦</i>
          </div>
          <div className="hero-caption">
            <span className="caption-rule" />
            <span>
              {HERO_CONTENT.caption.line1}
              <br />
              <b>{HERO_CONTENT.caption.line2}</b>
            </span>
          </div>
        </div>
      </div>

      <div className="hero-bottom-band">
        <span>✦</span> {HERO_CONTENT.tagline} <span>✦</span>
      </div>
    </section>
  );
}

export default HeroSection;
