"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { ForgeAtmosphere } from "./ForgeAtmosphere";

// Smooth classic easing for editorial scroll entrances and transitions.
const motionTiming: KeyframeAnimationOptions = {
  duration: 680,
  easing: "cubic-bezier(.22, 1, .36, 1)",
  fill: "both",
};

export function MotionSystem({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observed = new WeakSet<Element>();
    const observedTitles = new WeakSet<Element>();
    const observedPhotos = new WeakSet<Element>();

    const animateSlide = (element: HTMLElement, idxHint: number) => {
      if (media.matches) {
        element.removeAttribute("data-forge-pending");
        return;
      }

      element.removeAttribute("data-forge-pending");
      element.setAttribute("data-forge-glazing", "true");

      const explicitDir = element.getAttribute("data-forge-dir");
      const dir = explicitDir ?? "up";

      let startTranslate = "0 28px";
      if (dir === "left") startTranslate = "-24px 12px";
      if (dir === "right") startTranslate = "24px 12px";

      const animation = element.animate(
        [
          { opacity: 0, translate: startTranslate, scale: dir === "snap" ? "0.97" : "1" },
          { opacity: 1, translate: "0 0", scale: "1" },
        ],
        { ...motionTiming, delay: Math.min(idxHint, 3) * 70 },
      );
      animations.add(animation);
      animation.onfinish = () => {
        animations.delete(animation);
        animation.cancel();
      };
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          animateSlide(el, stagger++);
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );

    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (media.matches) return;
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.setAttribute("data-glaze-active", "true");
          } else {
            el.removeAttribute("data-glaze-active");
          }
        });
      },
      { threshold: 0.08 },
    );

    const photoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (media.matches) return;
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.setAttribute("data-photo-glaze-in", "true");
          } else {
            el.removeAttribute("data-photo-glaze-in");
          }
        });
      },
      { threshold: 0.14 },
    );

    const isInsideCustomMotionEngine = (el: Element) =>
      Boolean(
        el.closest("[data-yard-scene]") ||
          el.closest("[data-side-row]") ||
          el.closest("[data-home-gears]") ||
          el.closest("[data-wheel-card]"),
      );

    const scan = () => {
      const revealSelector = [
        "main [data-motion-reveal]",
        "main [data-forge-reveal]",
        "main section > header",
        "main article > header",
        "footer nav",
      ].join(", ");

      document.querySelectorAll(revealSelector).forEach((element) => {
        if (observed.has(element)) return;
        if (element.hasAttribute("data-reveal")) return;
        if (element.closest("[inert], [aria-hidden='true']")) return;
        // Nested panels get their own entrance, without animating twice with their parent.
        if (element.parentElement?.closest("[data-motion-reveal], [data-forge-reveal]")) return;
        if (isInsideCustomMotionEngine(element)) return;
        observed.add(element);

        if (!media.matches) {
          const rect = element.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.94) {
            element.setAttribute("data-forge-pending", "true");
          }
        }
        revealObserver.observe(element);
      });

      document.querySelectorAll("main h1, main h2").forEach((heading) => {
        if (observedTitles.has(heading)) return;
        if (heading.closest("[inert], [aria-hidden='true'], .sr-only")) return;
        if (isInsideCustomMotionEngine(heading)) return;
        observedTitles.add(heading);
        if (heading.children.length === 0 && heading.textContent?.trim()) {
          heading.setAttribute("data-glaze-text", heading.textContent);
        }
        titleObserver.observe(heading);
      });

      document.querySelectorAll("main [data-photo-glaze]").forEach((frame) => {
        if (observedPhotos.has(frame)) return;
        if (frame.closest("[inert], [aria-hidden='true']")) return;
        if (isInsideCustomMotionEngine(frame)) return;
        observedPhotos.add(frame);
        photoObserver.observe(frame);
      });
    };

    const frame = requestAnimationFrame(() => {
      if (pathname !== "/events") {
        const main = document.querySelector("main");
        if (main && !media.matches) {
          const mainAnim = main.animate(
            [{ opacity: 0.25 }, { opacity: 1 }],
            { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" },
          );
          animations.add(mainAnim);
          mainAnim.onfinish = () => animations.delete(mainAnim);
        }
      }
      scan();
    });

    let scanFrame = 0;
    const mutations = new MutationObserver((records) => {
      // Ignore countdown text updates; batch route/section additions into one scan.
      if (scanFrame || !records.some((record) => {
        if (record.target instanceof Element && record.target.closest("[role='timer']")) return false;
        return record.type === "attributes" || Array.from(record.addedNodes).some((node) => node.nodeType === Node.ELEMENT_NODE);
      })) return;
      scanFrame = requestAnimationFrame(() => { scanFrame = 0; scan(); });
    });
    mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["inert"] });

    const reduce = () => {
      if (media.matches) {
        animations.forEach((animation) => animation.cancel());
        document
          .querySelectorAll("[data-forge-pending]")
          .forEach((el) => el.removeAttribute("data-forge-pending"));
      }
    };
    media.addEventListener("change", reduce);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scanFrame);
      revealObserver.disconnect();
      titleObserver.disconnect();
      photoObserver.disconnect();
      mutations.disconnect();
      animations.forEach((animation) => animation.cancel());
      document.querySelectorAll("[data-forge-pending]").forEach((el) => el.removeAttribute("data-forge-pending"));
      media.removeEventListener("change", reduce);
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
      {children}
      <ForgeAtmosphere />
    </MotionConfig>
  );
}
