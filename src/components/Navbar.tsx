"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "@/components/Brand";
import { NAV_LINKS } from "@/lib/constants";
import { SERVICE_PAGES } from "@/lib/site-content";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <header className="site-header">
      <nav className="site-container nav-row" aria-label="Primary navigation">
        <Brand
          className="brand"
          onClick={() => setMenuOpen(false)}
          loading="eager"
        />
        <div className="desktop-nav">
          {NAV_LINKS.map((link) =>
            link.label === "Services" ? (
              <div
                className={`nav-dropdown ${servicesOpen ? "open" : ""}`}
                key={link.href}
              >
                <button
                  type="button"
                  className={active(link.href) ? "active" : ""}
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  Services
                </button>
                <div className="nav-dropdown-menu">
                  {SERVICE_PAGES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      prefetch={true}
                      onClick={() => setServicesOpen(false)}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                className={active(link.href) ? "active" : ""}
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
        <Link href="/contact" prefetch={true} className="nav-appointment">
          <span aria-hidden="true">&#128197;</span> Book appointment
        </Link>
        <button
          type="button"
          className="menu-trigger"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setServicesOpen(false);
          }}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Toggle menu</span>
        </button>
      </nav>
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) =>
          link.label === "Services" ? (
            <div className="mobile-services" key={link.href}>
              <button
                type="button"
                className="mobile-services-trigger"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services
                <span aria-hidden="true">{servicesOpen ? "−" : "+"}</span>
              </button>
              {servicesOpen &&
                SERVICE_PAGES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    prefetch={true}
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    {service.title}
                  </Link>
                ))}
            </div>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              prefetch={true}
              onClick={() => setMenuOpen(false)}
              className={active(link.href) ? "active" : ""}
            >
              {link.label}
            </Link>
          ),
        )}
        <Link
          href="/contact"
          prefetch={true}
          onClick={() => setMenuOpen(false)}
          className="btn-primary"
        >
          Book appointment
        </Link>
      </div>
    </header>
  );
}
