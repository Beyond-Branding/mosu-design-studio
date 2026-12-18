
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
        const title = mobileTitle.current;
        const paragraph = mobileParagraph.current;
        const image1 = mobileImage1.current;
        const image2 = mobileImage2.current;

        if (!pin || !title || !paragraph || !image1 || !image2) {
          return;
        }

        // Initial text states

        gsap.set(title, {
          scale: 1,
          y: 0,
          opacity: 1,
          transformOrigin: "center center",
        });

        gsap.set(paragraph, {
          opacity: 0,
          y: 30,
        });

        // Text animation and pinning

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: "+=650",
            scrub: 0.4,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Title moves upwards
        tl.to(title, {
          scale: 0.62,
          y: "-10svh",
          duration: 0.6,
          ease: "none",
        });

        // Description appears
        tl.to(paragraph, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "none",
        });

        // Title and description move out
        tl.to([title, paragraph], {
          y: "-100svh",
          opacity: 0,
          duration: 0.5,
          ease: "none",
        });

        // Images reveal separately as the user scrolls

        const imageAnimations = [image1, image2].map((image) => {
          return gsap.fromTo(
            image,
            {
              y: 50,
              autoAlpha: 0.7,
            },
            {
              y: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: image,
                start: "top 90%",
                end: "top 45%",
                scrub: 0.5,
              },
            }
          );
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();

          imageAnimations.forEach((animation) => {
            animation.scrollTrigger?.kill();
            animation.kill();
          });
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

        {/* TITLE + DESCRIPTION */}

        <div
          ref={mobilePin}
          className="
            relative
            min-h-[100svh]
            overflow-hidden
            bg-[#242323]
            px-0
            pt-[23svh]
          "
        >
          {/* TITLE */}

          <div
            ref={mobileTitle}
            className="
              relative
              z-20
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
              relative
              z-20
              mx-auto
              -mt-16
              w-full
              max-w-[380px]
              px-6
              text-center
              text-[15px]
              leading-[1.8]
              text-neutral-300
            "
          >
            {description}
          </p>
        </div>

        {/* =========================================
            FIRST IMAGE
        ========================================= */}

        <div
          ref={mobileImage1}
          className="
            relative
            h-[100svh]
            w-full
            overflow-hidden
            bg-[#242323]
          "
        >
          <Image
            src={leftImage}
            alt="MOSU creative studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* =========================================
            SECOND IMAGE
        ========================================= */}

        <div
          ref={mobileImage2}
          className="
            relative
            h-[100svh]
            w-full
            overflow-hidden
            bg-[#242323]
          "
        >
          <Image
            src={rightImage}
            alt="MOSU creative studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* =========================================
          TABLET + DESKTOP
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
          {/* TITLE */}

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

          {/* DESCRIPTION */}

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
