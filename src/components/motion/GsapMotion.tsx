"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * GSAP motion layer for the public site, driven by data attributes so
 * server components stay server components:
 *
 * - data-gsap="hero-title"  SplitText line mask reveal, hero timeline
 * - data-gsap="hero-fade"   staggered fade in the hero timeline
 * - data-gsap="hero-name"   giant name rise in the hero timeline
 * - data-gsap="split"       SplitText word reveal on scroll
 * - data-gsap="reveal"      ScrollTrigger.batch card/row reveal
 * - data-gsap="parallax"    scrubbed cover parallax inside its frame
 * - data-gsap-count="42"    count up on scroll, suffix in data-gsap-suffix
 * - data-gsap="orb"         gentle float loop for the agent orb
 * - data-gsap="scene-title" giant outlined project title scrub drift
 *
 * Content is visible without JS: every tween uses from(), initial
 * states are set by GSAP only, and prefers-reduced-motion skips the
 * whole layer. Transform and opacity only.
 */
export function GsapMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (reduce.matches) return;

      let cancelled = false;
      const splits: SplitText[] = [];

      const setup = () => {
        if (cancelled) return;

        // Hero timeline: headline lines, then supporting text and CTAs.
        const heroTitle = document.querySelector<HTMLElement>(
          '[data-gsap="hero-title"]',
        );
        if (heroTitle) {
          const split = SplitText.create(heroTitle, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            aria: "auto",
          });
          splits.push(split);
          split.masks.forEach((mask) => mask.classList.add("gsap-mask"));
          const tl = gsap.timeline({
            defaults: { ease: "power4.out" },
          });
          tl.from(split.lines, {
            yPercent: 115,
            duration: 1,
            stagger: 0.12,
          })
            .from(
              '[data-gsap="hero-fade"]',
              { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.12 },
              "-=0.55",
            )
            .from(
              '[data-gsap="hero-name"]',
              { yPercent: 24, autoAlpha: 0, duration: 1.1 },
              "-=0.6",
            );
        } else {
          gsap.from('[data-gsap="hero-fade"]', {
            y: 26,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          });
        }

        // Section headings: word stagger when they enter.
        document
          .querySelectorAll<HTMLElement>('[data-gsap="split"]')
          .forEach((heading) => {
            const split = SplitText.create(heading, {
              type: "words",
              mask: "words",
              autoSplit: true,
              aria: "auto",
            });
            splits.push(split);
            split.masks.forEach((mask) => mask.classList.add("gsap-mask"));
            gsap.from(split.words, {
              yPercent: 110,
              duration: 0.75,
              stagger: 0.045,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 86%",
                once: true,
              },
            });
          });

        // Cards and rows: batched reveal, one trigger system.
        const revealItems = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="reveal"]',
        );
        if (revealItems.length > 0) {
          gsap.set(revealItems, { y: 34, autoAlpha: 0 });
          ScrollTrigger.batch(revealItems, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                duration: 0.85,
                stagger: 0.09,
                ease: "power3.out",
                overwrite: true,
              }),
          });
          // Safety net: anything already past the trigger line on load
          // (deep link, restored scroll) must not stay hidden.
          requestAnimationFrame(() => {
            revealItems.forEach((item) => {
              if (item.getBoundingClientRect().top < window.innerHeight * 0.9) {
                gsap.to(item, { y: 0, autoAlpha: 1, duration: 0.6, overwrite: "auto" });
              }
            });
          });
        }

        // Project covers: gentle scrubbed parallax inside the frame.
        document
          .querySelectorAll<HTMLElement>('[data-gsap="parallax"]')
          .forEach((cover) => {
            gsap.fromTo(
              cover,
              { yPercent: -4, scale: 1.08 },
              {
                yPercent: 4,
                scale: 1.08,
                ease: "none",
                scrollTrigger: {
                  trigger: cover.parentElement ?? cover,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              },
            );
          });

        // Stats: count up once when visible.
        document
          .querySelectorAll<HTMLElement>("[data-gsap-count]")
          .forEach((element) => {
            const target = Number(element.dataset.gsapCount ?? "0");
            if (!Number.isFinite(target)) return;
            const suffix = element.dataset.gsapSuffix ?? "";
            const prefix = element.dataset.gsapPrefix ?? "";
            const decimals = Number(element.dataset.gsapDecimals ?? "0");
            const state = { value: 0 };
            gsap.to(state, {
              value: target,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
              onUpdate: () => {
                element.textContent =
                  prefix + state.value.toFixed(decimals) + suffix;
              },
              onComplete: () => {
                element.textContent = prefix + target.toFixed(decimals) + suffix;
              },
            });
          });


        // Giant outlined project titles drift across their scene.
        document
          .querySelectorAll<HTMLElement>('[data-gsap="scene-title"]')
          .forEach((title, index) => {
            gsap.fromTo(
              title,
              { xPercent: index % 2 === 0 ? 4 : -4 },
              {
                xPercent: index % 2 === 0 ? -4 : 4,
                ease: "none",
                scrollTrigger: {
                  trigger: title.parentElement ?? title,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            );
          });

        // Agent orb: slow float, transform only, killed on revert.
        document
          .querySelectorAll<HTMLElement>('[data-gsap="orb"]')
          .forEach((orb) => {
            gsap.to(orb, {
              y: -8,
              duration: 2.6,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
          });

        ScrollTrigger.refresh();
      };

      // Split after fonts so line breaks are measured correctly.
      if (document.fonts?.ready) {
        void document.fonts.ready.then(setup);
      } else {
        setup();
      }
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);

      return () => {
        cancelled = true;
        window.removeEventListener("load", onLoad);
        splits.forEach((split) => split.revert());
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
