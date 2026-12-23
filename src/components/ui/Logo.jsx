import { Scissors } from "lucide-react";
import { SITE } from "../../constants/siteConfig";

function Logo() {
  return (
    <a
      href="#home"
      className="flex items-center gap-3"
      aria-label={`${SITE.name} home`}
    >
      <span className="logo-mark">
        <span className="logo-om">ॐ</span>
        <span className="logo-needle">
          <Scissors size={15} strokeWidth={1.8} />
        </span>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold tracking-wide text-white">
          {SITE.shortName}
        </span>
        <span className="block text-[10px] font-semibold tracking-[.25em] text-amber-200">
          &amp; {SITE.subName}
        </span>
      </span>
    </a>
  );
}

export default Logo;
