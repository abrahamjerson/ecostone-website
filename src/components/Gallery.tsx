"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { Expand } from "lucide-react";
import type { ImageGroup } from "@/lib/projects";

// Photo grid for a project. Clicking a photo opens a full-screen viewer (swipe, arrow keys, pinch/zoom).
export default function Gallery({ groups, title }: { groups: ImageGroup[]; title: string }) {
  const [index, setIndex] = useState(-1);
  const flat = groups.flatMap((g) => g.images.map((img) => ({ img, label: g.label })));

  const slides = flat.map(({ img, label }, i) => ({
    src: img.full.src,
    width: img.full.width,
    height: img.full.height,
    alt: `${title}, photo ${i + 1}`,
    description: label ? `${title} · ${label}` : title,
  }));

  // Index of each group's first photo in the flat slide list.
  const starts = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.images.length, 0));

  return (
    <>
      {groups.map((group, gi) => {
        const start = starts[gi];
        return (
          <div key={group.label ?? "main"} className="mt-8 first:mt-0">
            {group.label && <h3 className="mb-4 text-lg font-bold">{group.label}</h3>}
            <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${flat.length === 2 ? "" : "lg:grid-cols-3"}`}>
              {group.images.map((img, i) => {
                const n = start + i;
                // The first photo is shown large on bigger screens.
                const single = flat.length === 1;
                const hero = n === 0 && flat.length > 2;
                return (
                  <li key={img.thumb.src} className={single ? "col-span-2 lg:col-span-3" : hero ? "col-span-2 lg:row-span-2" : ""}>
                    <button
                      type="button"
                      onClick={() => setIndex(n)}
                      className={`group relative block w-full overflow-hidden rounded-xl bg-mist ${single ? "aspect-[16/9]" : hero ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"}`}
                      aria-label={`Open photo ${n + 1} of ${flat.length}`}
                    >
                      <Image
                        src={hero || single ? img.full.src : img.thumb.src}
                        alt={`${title}, photo ${n + 1}`}
                        fill
                        priority={n === 0}
                        sizes={hero || single ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, 50vw"}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors group-hover:bg-ink/30">
                        <Expand className="size-7 text-white opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Captions, Counter, Thumbnails, Zoom]}
        captions={{ descriptionTextAlign: "center" }}
        thumbnails={{ width: 96, height: 64, border: 0, borderRadius: 6, gap: 8 }}
        zoom={{ maxZoomPixelRatio: 2 }}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { backgroundColor: "rgba(10, 14, 24, 0.96)" } }}
      />
    </>
  );
}
