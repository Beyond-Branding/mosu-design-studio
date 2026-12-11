
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const founderRef = useRef<HTMLDivElement>(null);
  const directorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const panel = panelRef.current;
    const founder = founderRef.current;
    const director = directorRef.current;

    if (!section || !image || !panel || !founder || !director) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // MOBILE ANIMATION
      mm.add("(max-width: 767px)", () => {
        const textElements =
          gsap.utils.toArray<HTMLElement>(".about-reveal");

        gsap.set(section, {
          height: "100svh",
          minHeight: 0,
        });

        gsap.set(image, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100svh",
          zIndex: 40,
        });

        gsap.set([founder, director], {
          autoAlpha: 0,
          y: 20,
        });

        gsap.set(panel, {
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: "58svh",
          minHeight: 0,
          yPercent: 100,
          zIndex: 50,
          overflowY: "auto",
          overflowX: "hidden",
          overscrollBehavior: "contain",
          WebkitOverflowScrolling: "touch",
        });

        gsap.set(textElements, {
          autoAlpha: 0,
          y: 20,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=2600",
            scrub: 0.6,
            pin: section,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. Image shrinks
        tl.to(image, {
          height: "42svh",
          duration: 1.2,
          ease: "power2.inOut",
        });

        // 2. Founder appears
        tl.to(founder, {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        });

        // 3. Director appears
        tl.to(director, {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        });

        // 4. About panel slides up
        tl.to(panel, {
          yPercent: 0,
          duration: 1,
          ease: "power2.out",
        });

        // 5. Content appears sequentially
        textElements.forEach((item) => {
          tl.to(item, {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          });
        });

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      // TABLET + DESKTOP — UNCHANGED
      mm.add("(min-width: 768px)", () => {
        const textElements =
          gsap.utils.toArray<HTMLElement>(".about-reveal");

        gsap.set(image, {
          width: "50%",
        });

        gsap.set(panel, {
          left: "50%",
          width: "50%",
          xPercent: 0,
        });

        gsap.set(textElements, {
          opacity: 0,
          y: 30,
        });

        gsap.set([founder, director], {
          opacity: 0,
          y: 25,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=2800",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(textElements, {
          opacity: 1,
          y: 0,
          duration: 2.5,
          stagger: 0.35,
          ease: "power2.out",
        });

        tl.to({}, {
          duration: 2,
        });

        tl.to(
          image,
          {
            width: "100%",
            duration: 3,
            ease: "power1.inOut",
          },
          "<"
        );

        tl.to(
          panel,
          {
            xPercent: 100,
            duration: 3,
            ease: "power1.inOut",
          },
          "<"
        );

        tl.to({}, {
          duration: 0.5,
        });

        tl.to(founder, {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
        });

        tl.to(
          director,
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.8"
        );

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        overflow-hidden
        bg-[#242323]
        min-h-screen
        md:h-screen
        md:min-h-[650px]
      "
    >
      {/* IMAGE */}
      <div
        ref={imageRef}
        className="
          relative
          h-screen
          w-full
          overflow-hidden
          md:absolute
          md:inset-y-0
          md:left-0
          md:h-auto
        "
      >
        <Image
          src="https://res.cloudinary.com/i1hfhoaw/image/upload/v1789642206/founders_3.png"
          alt="MOSU Founders"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/10" />

        {/* FOUNDER AND DIRECTOR NAMES */}
        <div
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-6
            z-50
            px-5
            text-white
            sm:bottom-10
            sm:px-8
            md:bottom-12
            md:px-10
            lg:bottom-16
            lg:px-16
          "
        >
          <div
            className="
              relative
              flex
              w-full
              flex-col
              gap-5
              sm:flex-row
              sm:items-end
              sm:justify-between
              sm:gap-0
            "
          >
            <div
              ref={founderRef}
              className="
                text-left
                sm:absolute
                sm:bottom-0
                sm:left-0
              "
            >
              <p
                className="
                  text-[8px]
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-white/80
                  sm:text-[9px]
                  sm:tracking-[0.4em]
                  lg:text-[11px]
                "
              >
                Founder & CEO
              </p>

              <h2
                className="
                  mt-1
                  text-2xl
                  font-medium
                  leading-none
                  tracking-tight
                  sm:mt-2
                  sm:text-3xl
                  md:text-4xl
                  lg:text-5xl
                "
              >
                Pawan Sundriyal
              </h2>
            </div>

            <div
              ref={directorRef}
              className="
                text-left
                sm:absolute
                sm:right-0
                sm:bottom-0
                sm:text-right
              "
            >
              <p
                className="
                  text-[8px]
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-white/80
                  sm:text-[9px]
                  sm:tracking-[0.4em]
                  lg:text-[11px]
                "
              >
                Director & Creative Head
              </p>

              <h2
                className="
                  mt-1
                  text-2xl
                  font-medium
                  leading-none
                  tracking-tight
                  sm:mt-2
                  sm:text-3xl
                  md:text-4xl
                  lg:text-5xl
                "
              >
                Shreya Chakraborty
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* DARK ABOUT PANEL */}
      <div
        ref={panelRef}
        className="
          relative
          z-30
          flex
          min-h-[45vh]
          w-full
          items-start
          bg-[#242323]
          text-white
          md:items-center
          md:absolute
          md:inset-y-0
          md:left-1/2
          md:min-h-0
          md:w-1/2
        "
      >
        <div
          className="
            w-full
            max-w-[760px]
            px-5
            pt-5
            pb-10
            sm:px-10
            sm:py-12
            md:px-12
            md:py-0
            lg:px-16
            xl:px-24
          "
        >
          <p
            className="
              about-reveal
              mb-3
              text-[9px]
              uppercase
              tracking-[0.35em]
              text-white/50
              sm:mb-7
              sm:text-[10px]
              lg:text-[11px]
              lg:tracking-[0.45em]
            "
          >
            ABOUT MOSU
          </p>

          <div
            className="
              space-y-3
              sm:space-y-7
              lg:space-y-6
            "
          >
            <p
              className="
                about-reveal
                max-w-[700px]
                text-[12px]
                font-light
                leading-[1.5]
                sm:text-[16px]
                sm:leading-[1.7]
                lg:text-[18px]
                lg:leading-[1.8]
              "
            >
              Every remarkable project begins with an idea worth believing in.
            </p>

            <p
              className="
                about-reveal
                max-w-[700px]
                text-[12px]
                font-light
                leading-[1.5]
                sm:text-[16px]
                sm:leading-[1.7]
                lg:text-[18px]
                lg:leading-[1.8]
              "
            >
              For Pawan Sundriyal and Shreya Chakraborty, that belief became
              MOSU, born from a shared instinct to create with intention and
              shaped by curiosity, experimentation and an enduring sensitivity
              to craft. Today, that instinct takes form through bespoke art,
              sculptural objects and architectural elements, each considered
              in relation to the space it belongs to.
            </p>

            <p
              className="
                about-reveal
                max-w-[700px]
                text-[12px]
                font-light
                leading-[1.5]
                sm:text-[16px]
                sm:leading-[1.7]
                lg:text-[18px]
                lg:leading-[1.8]
              "
            >
              The name brings together MO, the moon, and SU, the sun, two
              contrasting forces that came to embody a quiet philosophy of
              harmony, duality and balance, which continues to sit at the heart
              of the studio.
            </p>

            {/* DISCOVER MORE BUTTON */}
            <div className="about-reveal pt-1 pb-4 sm:pt-5 sm:pb-0">
              <Link
                href="/about"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-white
                  px-5
                  py-2.5
                  text-[9px]
                  uppercase
                  tracking-[0.2em]
                  transition-all
                  duration-500
                  hover:bg-white
                  hover:text-black
                  sm:gap-3
                  sm:px-7
                  sm:py-3.5
                  sm:text-[10px]
                  lg:px-8
                  lg:py-4
                  lg:text-[11px]
                "
              >
                DISCOVER MORE

                <span
                  className="
                    transition-transform
                    duration-500
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
