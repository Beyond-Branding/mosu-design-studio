
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceData } from "./experienceData";

gsap.registerPlugin(ScrollTrigger);

const bespokeSlide = {
  title: "Bespoke",
  titleLine2: "by Nature",
  subtitle: "01",
  description:
    "Every piece is conceived for a specific space, story and purpose. From art installations and mirrors to lighting, furniture and sculptural elements, nothing feels generic or off-the-shelf.",
  image:
    "https://res.cloudinary.com/i1hfhoaw/image/upload/v1793383533/bespoke_by_nature.png",
};

export default function Experience() {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = section.current;

    if (!root) return;

    const mm = gsap.matchMedia();

    // ==========================================
    // MOBILE / TABLET
    // BESPOKE + EXPERIENCE
    // ==========================================

    mm.add("(max-width: 1023px)", () => {
      const slides = gsap.utils.toArray<HTMLElement>(
        ".mobile-exp-slide",
        root
      );

      if (!slides.length) return;

      gsap.set(slides, {
        autoAlpha: 0,
      });

      gsap.set(slides[0], {
        autoAlpha: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: `+=${slides.length * 1800}`,
          scrub: 2.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      slides.forEach((slide, index) => {
        if (index === 0) return;

        tl.to(slides[index - 1], {
          autoAlpha: 0,
          duration: 1,
        });

        tl.to(
          slide,
          {
            autoAlpha: 1,
            duration: 1,
          },
          "<"
        );
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    // ==========================================
    // DESKTOP
    // ORIGINAL EXPERIENCE ANIMATION
    // ==========================================

    mm.add("(min-width: 1024px)", () => {
      const slides = gsap.utils.toArray<HTMLElement>(
        ".exp-slide",
        root
      );

      slides.forEach((slide, index) => {
        gsap.set(slide, {
          autoAlpha: index === 0 ? 1 : 0,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: `+=${slides.length * 1800}`,
          scrub: 2.5,
          pin: true,
          anticipatePin: 1,
        },
      });

      slides.forEach((slide, index) => {
        if (index === 0) return;

        tl.to(slides[index - 1], {
          autoAlpha: 0,
          duration: 1,
        });

        tl.to(
          slide,
          {
            autoAlpha: 1,
            duration: 1,
          },
          "<"
        );
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      className="relative h-screen overflow-hidden bg-[#242323]"
    >
      {/* ==========================================
          MOBILE / TABLET BESPOKE
      ========================================== */}

      <div className="mobile-exp-slide absolute inset-0 bg-[#242323] lg:hidden">
        <Image
          src={bespokeSlide.image}
          alt="Bespoke by Nature"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover"
        />

        <div
          className="
            absolute
            inset-0
            z-10
            bg-gradient-to-t
            from-black/80
            via-black/20
            to-transparent
          "
        />

        <div
          className="
            absolute
            inset-0
            z-20
            flex
            flex-col
            justify-end
            p-6
            pb-14
            sm:p-8
            sm:pb-8
            text-white
          "
        >
          <p className="mb-3 text-[11px] sm:text-xs uppercase tracking-[0.35em] text-white/60">
            01
          </p>

          <h2 className="font-black uppercase leading-none text-white text-4xl sm:text-6xl">
            Bespoke
            <br />
            by Nature
          </h2>

          <p className="mt-4 max-w-md text-xs sm:mt-6 sm:text-base leading-relaxed text-white/75">
            {bespokeSlide.description}
          </p>
        </div>
      </div>

      {/* ==========================================
          MOBILE / TABLET EXPERIENCE SLIDES
      ========================================== */}

      {experienceData.map((item) => (
        <div
          key={`mobile-${item.title}`}
          className="mobile-exp-slide absolute inset-0 bg-[#242323] lg:hidden"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div
            className="
              absolute
              inset-0
              z-10
              bg-gradient-to-t
              from-black/80
              via-black/20
              to-transparent
            "
          />

          <div
            className="
              absolute
              inset-0
              z-20
              flex
              flex-col
              justify-end
              p-6
              pb-14
              sm:p-8
              sm:pb-8
              text-white
            "
          >
            <p className="mb-3 text-[11px] sm:text-xs uppercase tracking-[0.35em] text-white/60">
              {item.subtitle}
            </p>

            <h2 className="font-black uppercase leading-none text-white text-4xl sm:text-6xl">
              {item.title}
              <br />
              {item.titleLine2}
            </h2>

            <p className="mt-4 max-w-md text-xs sm:mt-6 sm:text-base leading-relaxed text-white/75">
              {item.description}
            </p>
          </div>
        </div>
      ))}

      {/* ==========================================
          DESKTOP EXPERIENCE SLIDES
          ORIGINAL MARKUP AND STYLING
      ========================================== */}

      {experienceData.map((item) => (
        <div
          key={`desktop-${item.title}`}
          className="exp-slide absolute inset-0 bg-[#242323] hidden lg:block"
        >
          {/* IMAGE */}
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          {/* TEXT BACKGROUND GRADIENT */}
          <div
            className="
              absolute
              inset-0
              z-10
              bg-gradient-to-t
              from-black/80
              via-black/20
              to-transparent
            "
          />

          {/* CONTENT */}
          <div
            className="
              absolute
              inset-0
              z-20
              flex
              flex-col
              justify-end
              p-6
              pb-14
              sm:p-8
              sm:pb-8
              lg:p-10
              lg:pb-10
              text-white
            "
          >
            {/* LABEL */}
            <p
              className="
                mb-3
                text-[11px]
                sm:text-xs
                uppercase
                tracking-[0.35em]
                text-white/60
              "
            >
              {item.subtitle}
            </p>

            {/* HEADING */}
            <h2
              className="
                font-black
                uppercase
                leading-none
                text-white
                text-4xl
                sm:text-6xl
                lg:text-7xl
              "
            >
              {item.title}
              <br />
              {item.titleLine2}
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-4
                max-w-md
                text-xs
                sm:mt-6
                sm:text-base
                leading-relaxed
                text-white/75
              "
            >
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
