"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Photo } from "@/lib/projects";

export type HeroSlide = { photo: Photo; title: string; location: string; href: string };

// Full-screen crossfading project photos for the home page hero, each labelled with its project.
export default function HeroSlider({ slides, interval = 6000 }: { slides: HeroSlide[]; interval?: number }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides.length, interval, active]); // `active` restarts the timer after a manual pick

  const current = slides[active];

  return (
    <>
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.photo.src}
            aria-hidden={i !== active}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.photo.src}
              alt={`${s.title}, ${s.location}`}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              sizes="100vw"
              className={`object-cover ${i === active ? "animate-hero-zoom" : ""}`}
            />
          </div>
        ))}
      </div>

      {/* Project label + slide picker, bottom-right on larger screens */}
      <div className="absolute bottom-24 right-0 z-20 hidden w-full lg:block">
        <div className="container-x flex flex-col items-end gap-4">
          <Link
            href={current.href}
            className="group flex items-center gap-3 rounded-full bg-white/10 py-2 pl-5 pr-2 text-sm text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <span>
              <span className="font-semibold">{current.title}</span>
              <span className="text-white/70"> · {current.location}</span>
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-white text-ink transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
          <div className="flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.photo.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show ${s.title}`}
                aria-current={i === active}
                className="py-2"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
