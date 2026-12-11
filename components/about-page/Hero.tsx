
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const leftImage =
  "https://res.cloudinary.com/i1hfhoaw/image/upload/v1790086054/0a7e6486-ff97-4fc5-be0a-fa028d4aeeba.jpg.jpg";

const rightImage =
  "https://res.cloudinary.com/i1hfhoaw/image/upload/v1790086221/IMG_0688.jpg";

const description =
  "MOSU is a Bombay-based creative studio crafting bespoke art, sculptural objects and architectural elements for luxury residences, hotels and resorts, with a distinctive sensitivity to material, craft and detail.";

export default function AboutHero() {
  const section = useRef<HTMLElement>(null);

  // Desktop refs
  const desktopTitle = useRef<HTMLDivElement>(null);
  const desktopParagraph = useRef<HTMLParagraphElement>(null);

  // Mobile refs
  const mobilePin = useRef<HTMLDivElement>(null);
  const mobileTitle = useRef<HTMLDivElement>(null);
  const mobileParagraph = useRef<HTMLParagraphElement>(null);
  const mobileImage1 = useRef<HTMLDivElement>(null);
  const mobileImage2 = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = section.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* ============================================================
         TABLET + DESKTOP
         ============================================================ */

      mm.add("(min-width: 768px)", () => {
        const titleElement = desktopTitle.current;
        const paragraphElement = desktopParagraph.current;

        if (!titleElement || !paragraphElement) return;

        gsap.set(paragraphElement, {
          opacity: 0,
          y: 40,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "+=200%",
            scrub: true,
            pin: true,
          },
        });

        tl.to(titleElement, {
          scale: 0.7,
          y: -20,
          ease: "none",
        });

        tl.to(
          paragraphElement,
          {
            opacity: 1,
            y: 0,
            ease: "none",
          },
          "-=0.2"
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      /* ============================================================
         MOBILE ANIMATION
         ============================================================ */

      mm.add("(max-width: 767px)", () => {
        const pinElement = mobilePin.current;
        const titleElement = mobileTitle.current;
        const paragraphElement = mobileParagraph.current;
        const image1 = mobileImage1.current;
        const image2 = mobileImage2.current;

        if (
          !pinElement ||
          !titleElement ||
          !paragraphElement ||
          !image1 ||
          !image2
        ) return;

        // Initial states
        gsap.set(titleElement, {
          scale: 1,
          y: 0,
          transformOrigin: "center center",
        });

        gsap.set(paragraphElement, {
          opacity: 0,
          y: 30,
        });

        gsap.set([image1, image2], {
          y: "110%",
          autoAlpha: 1,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "+=2400",
            scrub: 0.6,
            pin: pinElement,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. WE'RE MOSU shrinks and moves upwards
        tl.to(titleElement, {
          scale: 0.68,
          y: "-25svh",
          duration: 1.2,
          ease: "none",
        });

        // 2. Description appears
        tl.to(
          paragraphElement,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "none",
          },
          "-=0.2"
        );

        // 3. First image slides up
        tl.to(image1, {
          y: 0,
          duration: 1,
          ease: "power2.out",
        });

        // 4. Second image slides up beside the first
        tl.to(image2, {
          y: 0,
          duration: 1,
          ease: "power2.out",
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });
    }, element);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={section}
      className="
        relative
        overflow-hidden
        bg-[#242323]
        text-white
      "
    >
      {/* ============================================================
          MOBILE ONLY
          ============================================================ */}

      <div className="block md:hidden">
        <div
          ref={mobilePin}
          className="
            relative
            h-[100svh]
            min-h-[650px]
            overflow-hidden
          "
        >
          {/* WE'RE MOSU */}
          <div
            className="
              absolute
              inset-0
              z-20
              flex
              items-center
              justify-center
              px-5
            "
          >
            <div ref={mobileTitle} className="text-center">
              <h2
                className="
                  text-[52px]
                  font-black
                  uppercase
                  leading-[0.9]
                  tracking-[-0.04em]
                "
              >
                WE'RE
              </h2>

              <h1
                className="
                  text-[68px]
                  font-black
                  uppercase
                  leading-[0.88]
                  tracking-[-0.05em]
                "
              >
                MOSU
              </h1>
            </div>
          </div>

          {/* Description */}
          <p
            ref={mobileParagraph}
            className="
              absolute
              left-1/2
              top-[48%]
              z-20
              w-full
              max-w-[330px]
              -translate-x-1/2
              px-5
              text-center
              text-[12px]
              leading-[1.6]
              text-neutral-300
            "
          >
            {description}
          </p>

          {/* Images - Side by Side */}
          <div
            className="
              absolute
              inset-x-4
              bottom-6
              z-10
              flex
              items-center
              gap-3
            "
          >
            {/* First Image */}
            <div
              ref={mobileImage1}
              className="
                relative
                aspect-[3/4]
                min-w-0
                flex-1
                overflow-hidden
              "
            >
              <Image
                src={leftImage}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(max-width: 767px) 46vw"
              />
            </div>

            {/* Second Image */}
            <div
              ref={mobileImage2}
              className="
                relative
                aspect-[3/4]
                min-w-0
                flex-1
                overflow-hidden
              "
            >
              <Image
                src={rightImage}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(max-width: 767px) 46vw"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          TABLET + DESKTOP
          ============================================================ */}

      <div className="hidden min-h-screen md:block">

        {/* Left Image */}
        <div
          className="
            absolute
            inset-y-0
            left-0
            w-[25%]
            lg:w-[30%]
          "
        >
          <Image
            fill
            priority
            src={leftImage}
            alt=""
            className="object-cover"
            sizes="30vw"
          />
        </div>

        {/* Right Image */}
        <div
          className="
            absolute
            inset-y-0
            right-0
            w-[25%]
            lg:w-[30%]
          "
        >
          <Image
            fill
            priority
            src={rightImage}
            alt=""
            className="object-cover"
            sizes="30vw"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/2" />

        {/* Content */}
        <div
          className="
            relative
            z-20
            mx-auto
            flex
            min-h-screen
            w-full
            max-w-[42rem]
            flex-col
            items-center
            justify-center
            px-8
            text-center
            lg:px-10
          "
        >
          {/* Title */}
          <div ref={desktopTitle}>
            <h2
              className="
                text-5xl
                font-black
                uppercase
                leading-none
                md:text-7xl
                lg:text-[7vw]
              "
            >
              WE'RE
            </h2>

            <h1
              className="
                text-6xl
                font-black
                uppercase
                leading-none
                md:text-8xl
                lg:text-[9vw]
              "
            >
              MOSU
            </h1>
          </div>

          {/* Paragraph */}
          <p
            ref={desktopParagraph}
            className="
              mt-8
              w-full
              max-w-[500px]
              text-sm
              leading-relaxed
              text-neutral-300
              md:text-base
              lg:max-w-full
              lg:text-lg
            "
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
