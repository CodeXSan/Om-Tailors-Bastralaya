import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { FOOTER_CONTENT } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";
import Logo from "../ui/Logo";

function Footer() {
  return (
    <footer className="footer">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
              {FOOTER_CONTENT.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className="social-link"
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              className="social-link"
              href={SITE.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              className="social-link"
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/50 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE.name}. {FOOTER_CONTENT.rights}
          </span>
          <span>{FOOTER_CONTENT.credit}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
