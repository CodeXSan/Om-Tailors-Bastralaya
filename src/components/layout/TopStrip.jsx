import { MapPin } from "lucide-react";
import { HERO_CONTENT } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";

function TopStrip() {
  return (
    <div className="top-strip hidden sm:block">
      <div className="container-wide flex items-center justify-between py-2 text-xs">
        <span>{HERO_CONTENT.trustLabel}</span>
        <span className="flex items-center gap-2">
          <MapPin size={13} />
          {SITE.shortAddress}
        </span>
      </div>
    </div>
  );
}

export default TopStrip;
