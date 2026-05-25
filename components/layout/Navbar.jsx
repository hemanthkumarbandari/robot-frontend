"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SiteLink from "@/components/ui/SiteLink";
import { useSiteSection } from "@/components/providers/SiteContentProvider";
import { defaultSiteContent } from "@/lib/cms/defaults";
import { useMediaQuery, useNavbarScroll } from "@/hooks/useNavbarScroll";

function NavDropdownColumn({ column, onNavigate }) {
  return (
    <div className={`drop_inner_box ${column.className || ""}`.trim()}>
      {column.title && (
        <h3>
          {column.icon && <i className={column.icon} />} {column.title}
        </h3>
      )}
      {column.links.map((link) => (
        <div className="nav-link" key={link.href}>
          <SiteLink href={link.href} onClick={onNavigate}>
            {link.label}
          </SiteLink>
        </div>
      ))}
    </div>
  );
}

function NavDropdown({ item, isMobile, onNavigate }) {
  const [open, setOpen] = useState(false);

  return (
    <li
      className={`dropdown nav-link ${item.className || ""}`.trim()}
      onMouseEnter={() => !isMobile && setOpen(true)}
      onMouseLeave={() => !isMobile && setOpen(false)}
    >
      <button
        type="button"
        className="dropdown-toggle"
        aria-expanded={open}
        onClick={() => isMobile && setOpen((prev) => !prev)}
      >
        {item.categoryHref ? (
          <SiteLink href={item.categoryHref} className="nav-category-link" onClick={(e) => e.stopPropagation()}>
            {item.label}
          </SiteLink>
        ) : (
          item.label
        )}
        <span className="caret" />
      </button>
      <div className={`dropdown-menu ${item.menuClassName || ""} ${open ? "open" : ""}`.trim()} style={open ? { display: "block" } : undefined}>
        {item.columns.map((column, index) => (
          <NavDropdownColumn column={column} key={`${item.label}-${index}`} onNavigate={onNavigate} />
        ))}
      </div>
    </li>
  );
}

export default function Navbar() {
  const navigation = useSiteSection("navigation") || defaultSiteContent.navigation;
  const mainNavItems = (navigation.mainNavItems || []).filter(
    (item) => item.label !== "All Services",
  );

  const isFixed = useNavbarScroll();
  const isMobile = useMediaQuery("(max-width: 991px)");
  const [menuOpen, setMenuOpen] = useState(false);
  const [navIconOpen, setNavIconOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflowY = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle("oli-nav-fixed", isFixed);
    return () => document.body.classList.remove("oli-nav-fixed");
  }, [isFixed]);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setNavIconOpen(false);
  };

  const toggleMobileMenu = () => {
    setMenuOpen((prev) => !prev);
    setNavIconOpen((prev) => !prev);
  };

  return (
    <section id="myHeader" className={isFixed ? "is-sticky" : ""}>
      <div className="container">
        <div className="row">
          <nav className="navbar">
            <div className="navbar-header">
              <button
                type="button"
                className={`navbar-toggle nav-icon4 ${navIconOpen ? "open" : ""}`}
                aria-label="Toggle navigation menu"
                onClick={toggleMobileMenu}
              >
                <span className="icon-bar" />
                <span className="icon-bar" />
                <span className="icon-bar" />
              </button>
              <SiteLink className="logo-img-class" href="/">
                <Image
                  alt="Robo Online logo"
                  src="https://www.onlinelegalindia.com/images/logo-cd-odr1.svg"
                  width={248}
                  height={50}
                  priority
                />
              </SiteLink>
            </div>

            <div
              className={`collapse navbar-collapse pull-right custom-pull-left ${menuOpen ? "in open" : ""}`}
              id="myNavbar"
            >
              <ul className="nav navbar-nav outside_nav">
                {mainNavItems.map((item) =>
                  item.href ? (
                    <li className={`nav-link ${item.className || ""}`.trim()} key={item.label}>
                      <SiteLink href={item.href} onClick={closeMobileMenu}>
                        {item.label}
                      </SiteLink>
                    </li>
                  ) : (
                    <NavDropdown item={item} isMobile={isMobile} key={item.label} onNavigate={closeMobileMenu} />
                  ),
                )}
                <li className="nav-link login_logo">
                  <i className="fas fa-user-circle" />
                </li>
                <li className="nav-link eM destop_border_block" />
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
