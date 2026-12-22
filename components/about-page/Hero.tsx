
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

const mobileImage =
  "https://res.cloudinary.com/i1hfhoaw/image/upload/v1789642206/founders_3.png";

const description =
  "MOSU is a Bombay-based creative studio crafting bespoke art, sculptural objects and architectural elements for luxury residences, hotels and resorts, with a distinctive sensitivity to material, craft and detail.";

export default function AboutHero() {
  const section = useRef<HTMLElement>(null);

  // Desktop refs
  const desktopTitle = useRef<HTMLDivElement>(null);
  const desktopParagraph = useRef<HTMLParagraphElement>(null);

  // Mobile refs
  const mobilePin = useRef<HTMLDivElement>(null);
  const mobileText = useRef<HTMLDivElement>(null);
  const mobileTitle = useRef<HTMLDivElement>(null);
  const mobileParagraph = useRef<HTMLParagraphElement>(null);
  const mobileImageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = section.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* =========================================
         TABLET + DESKTOP
      ========================================= */

      mm.add("(min-width: 768px)", () => {
        const title = desktopTitle.current;
        const paragraph = desktopParagraph.current;

        if (!title || !paragraph) return;

        gsap.set(paragraph, {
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

        tl.to(title, {
          scale: 0.62,
          y: "-3svh",
          duration: 1.2,
          ease: "none",
        });

        tl.to(
          paragraph,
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

      /* =========================================
         MOBILE
      ========================================= */

      mm.add("(max-width: 767px)", () => {
        const pin = mobilePin.current;
        const text = mobileText.current;
        const title = mobileTitle.current;
        const paragraph = mobileParagraph.current;
        const image = mobileImageRef.current;

        if (!pin || !text || !title || !paragraph || !image) return;

        gsap.set(text, {
          y: 0,
        });

        gsap.set(title, {
          scale: 1,
          opacity: 1,
          transformOrigin: "center center",
        });

        gsap.set(paragraph, {
          opacity: 0,
          y: 20,
        });

        gsap.set(image, {
          opacity: 0,
          y: 35,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: "+=1500",
            scrub: 0.4,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. Title shrinks
        tl.to(title, {
          scale: 0.65,
          duration: 1,
          ease: "none",
        });

        // 2. Description appears completely
        tl.to(
          paragraph,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "none",
          },
          ">"
        );

        // 3. Move title and description upwards together
        tl.to(text, {
          y: "-20svh",
          duration: 1,
          ease: "none",
        }, ">");

        // 4. Image appears ONLY after the text movement finishes
        tl.to(image, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "none",
        }, ">");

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
      className="relative overflow-hidden bg-[#242323] text-white"
    >
      {/* =========================================
          MOBILE
      ========================================= */}

      <div className="block md:hidden">
        <div
          ref={mobilePin}
          className="
            relative
            h-[100svh]
            overflow-hidden
            bg-[#242323]
          "
        >
          {/* TITLE + DESCRIPTION GROUP */}

          <div
            ref={mobileText}
            className="
              absolute
              left-0
              top-1/2
              z-20
              flex
              w-full
              -translate-y-1/2
              flex-col
              items-center
              text-center
            "
          >
            {/* TITLE */}

            <div
              ref={mobileTitle}
              className="
                flex
                flex-col
                items-center
                gap-4
                px-5
                text-center
              "
            >
              <h2
                className="
                  text-[48px]
                  font-black
                  uppercase
                  leading-none
                  tracking-[-0.04em]
                "
              >
                WE'RE
              </h2>

              <h1
                className="
                  text-[64px]
                  font-black
                  uppercase
                  leading-none
                  tracking-[0.02em]
                "
              >
                MOSU
              </h1>
            </div>

            {/* DESCRIPTION */}

            <p
              ref={mobileParagraph}
              className="
                mx-auto
                mt-4
                w-full
                max-w-[380px]
                px-6
                text-center
                text-[15px]
                leading-[1.7]
                text-neutral-300
              "
            >
              {description}
            </p>
          </div>

          {/* HORIZONTAL IMAGE */}

          <div
            ref={mobileImageRef}
            className="
              absolute
              left-0
              top-[calc(50%+12svh)]
              z-10
              w-full
              px-0
            "
          >
            <div className="relative h-[55vw] w-full">
              <Image
                src={mobileImage}
                alt="MOSU creative studio"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          TABLET + DESKTOP - UNCHANGED
      ========================================= */}

      <div className="hidden min-h-screen md:block">

        {/* LEFT IMAGE */}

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

        {/* RIGHT IMAGE */}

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

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/2" />

        {/* CONTENT */}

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

          <p
            ref={desktopParagraph}
            className="
              -mt-4 lg:-mt-4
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
