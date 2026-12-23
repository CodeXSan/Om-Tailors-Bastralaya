import { useState } from "react";
import { ChevronRight, Menu, MessageCircle, X } from "lucide-react";
import { COMMON_LABELS, NAV_ITEMS } from "../../constants/content";
import { SITE } from "../../constants/siteConfig";
import Logo from "../ui/Logo";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#171311]/95 backdrop-blur-xl">
      <div className="container-wide flex h-[76px] items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary hidden sm:inline-flex"
          >
            <MessageCircle size={16} />
            {COMMON_LABELS.whatsapp}
          </a>
          <button
            type="button"
            className="icon-control lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? COMMON_LABELS.closeMenu : COMMON_LABELS.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu lg:hidden" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu}>
              {item.label}
              <ChevronRight size={16} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
