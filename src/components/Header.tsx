"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/"; // transparent header over the home page photo
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers which page it was opened on, so it closes by itself when the page changes.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = !overHero || scrolled || open;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "").split("/").slice(0, 2).join("/"));

  // Active link is blue on the white header, and white + underlined over the home page photo.
  const linkTone = (active: boolean) =>
    active
      ? solid
        ? "text-brand"
        : "text-white underline decoration-2 underline-offset-8"
      : solid
        ? "text-ink hover:text-brand"
        : "text-white/85 hover:text-white";

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/90 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={solid ? "/logo.png" : "/logo-white.png"}
            alt={site.name}
            width={823}
            height={192}
            className="h-10 w-auto lg:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    linkTone(isActive("/projects/"))
                  }`}
                >
                  {item.label}
                  <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden />
                </Link>
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="w-60 overflow-hidden rounded-xl border border-line bg-white p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-mist hover:text-brand ${
                          pathname === child.href ? "text-brand" : "text-ink"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  linkTone(isActive(item.href))
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phones[0].tel}`}
            className={`flex items-center gap-2 text-sm font-semibold ${solid ? "text-ink" : "text-white"}`}
          >
            <Phone className="size-4" aria-hidden />
            {site.phones[0].display}
          </a>
          <Link href="/contact/" className="btn-primary">
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenedOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`-mr-2 rounded-full p-2 lg:hidden ${solid ? "text-ink" : "text-white"}`}
        >
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>

    </header>

      {/* Mobile menu (outside the header: the header's blur would trap a fixed panel inside it) */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-[45] overflow-y-auto bg-white transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col py-6">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-line">
              {item.children ? (
                <>
                  <p className="pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-slate">{item.label}</p>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`block py-3 font-display text-xl font-semibold ${pathname === child.href ? "text-brand" : "text-ink"}`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`block py-4 font-display text-xl font-semibold ${isActive(item.href) ? "text-brand" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Link href="/contact/" className="btn-primary py-4 text-base">
              Get a Quote
            </Link>
            <a href={`tel:${site.phones[0].tel}`} className="btn-outline py-4 text-base">
              <Phone className="size-4" aria-hidden /> Call {site.phones[0].display}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
