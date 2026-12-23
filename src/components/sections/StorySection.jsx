import { ArrowUpRight, Sparkles } from "lucide-react";
import { STORY_CONTENT } from "../../constants/content";
import SectionEyebrow from "../ui/SectionEyebrow";

function StorySection() {
  return (
    <section id="story" className="section-pad">
      <div className="container-wide grid items-center gap-14 lg:grid-cols-2">
        <div className="story-images">
          <img
            className="story-img-one"
            src={STORY_CONTENT.images.primary.src}
            alt={STORY_CONTENT.images.primary.alt}
            loading="lazy"
          />
          <img
            className="story-img-two"
            src={STORY_CONTENT.images.secondary.src}
            alt={STORY_CONTENT.images.secondary.alt}
            loading="lazy"
          />
          <div className="story-stamp" aria-hidden="true">
            <span>{STORY_CONTENT.stamp.top}</span>
            <b>{STORY_CONTENT.stamp.main}</b>
            <span>{STORY_CONTENT.stamp.bottom}</span>
          </div>
        </div>

        <div className="max-w-xl">
          <SectionEyebrow>{STORY_CONTENT.eyebrow}</SectionEyebrow>
          <h2 className="section-title mt-5">{STORY_CONTENT.title}</h2>
          <p className="mt-6 leading-8 text-stone-300">
            {STORY_CONTENT.description}
          </p>
          <div className="mt-8 flex items-start gap-3 border-l-2 border-saffron pl-5">
            <Sparkles className="mt-1 shrink-0 text-saffron" size={19} />
            <p className="font-display text-lg italic text-amber-200">
              {STORY_CONTENT.note}
            </p>
          </div>
          <a href="#contact" className="text-link mt-8 inline-flex">
            {STORY_CONTENT.ctaLabel}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default StorySection;
