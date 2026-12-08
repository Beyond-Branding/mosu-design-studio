
"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useLayoutEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { projects } from "../projects";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProjectDetailPage({ params }: Props) {
  const { slug } = use(params);

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const isCombined = project.isCombined === true;

  /*
   * GALLERY STRUCTURE
   */

  const gallery = project.gallery?.length
    ? project.gallery
    : [project.heroImage, project.image].filter(Boolean);

  const mainImage = gallery[0];
  const secondImage = gallery[1];
  const compositionImage = gallery[2];

  const gridImages = isCombined
    ? gallery
    : gallery.slice(3).filter(Boolean);

  const galleryOffset = isCombined ? 0 : 3;

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const conceptSectionRef = useRef<HTMLElement>(null);

  /*
   * CONCEPT SCROLL ANIMATION
   */

  
useLayoutEffect(() => {
  const section = conceptSectionRef.current;

  if (!section) return;

  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray<HTMLElement>(
      ".concept-editorial-line"
    );

    if (items.length === 0) return;

    const characters = items.map((item) =>
      gsap.utils.toArray<HTMLElement>(".concept-char", item)
    );

    // INITIAL STATE
    gsap.set(items, { autoAlpha: 0 });

    gsap.set(characters.flat(), {
      opacity: 0,
      filter: "blur(8px)",
      scale: 1.02,
      y: 0,
    });

    // FIRST SENTENCE VISIBLE
    gsap.set(items[0], { autoAlpha: 1 });

    gsap.set(characters[0], {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
    });

    // SCROLL-TRIGGERED ANIMATION
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 0.4,
        pin: true,
        anticipatePin: 1,
      },
    });

    // FIRST SENTENCE DISAPPEARS
    tl.to(characters[0], {
      opacity: 0,
      filter: "blur(8px)",
      scale: 0.98,
      duration: 0.35,
      stagger: {
        each: 0.008,
        from: "center",
      },
      ease: "power2.inOut",
    });

    tl.set(items[0], { autoAlpha: 0 });

    // SECOND SENTENCE APPEARS
    tl.set(items[1], { autoAlpha: 1 });

    tl.to(characters[1], {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      duration: 0.4,
      stagger: {
        each: 0.008,
        from: "center",
      },
      ease: "power2.out",
    });

  }, section);

  return () => {
    ctx.revert();
  };
}, []);


  /*
   * LOCK PAGE SCROLL
   */

  useEffect(() => {
    document.body.style.overflow = galleryOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [galleryOpen]);

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

  /*
   * KEYBOARD CONTROLS
   */

  useEffect(() => {
    if (!galleryOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setGalleryOpen(false);
      }

      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          current === 0 ? gallery.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          current === gallery.length - 1 ? 0 : current + 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [galleryOpen, gallery.length]);

  /*
   * OPEN GALLERY
   */

  const openGallery = (index: number) => {
    setActiveImage(index);
    setGalleryOpen(true);
  };

  /*
   * CONCEPT TEXT
   */

  const conceptText =
    project.concept ||
    "Bespoke metalwork and sculptural wall features become an integral part of the two residences. Refined finishes, textured surfaces and lighting give each interior its own distinct expression.";

  const words = conceptText.trim().split(/\s+/);
  const middle = Math.ceil(words.length / 2);

  const conceptLines = [
    words.slice(0, middle).join(" "),
    words.slice(middle).join(" "),
  ];

  return (
    <>
      <Navbar />

      {/* BACK TO PROJECTS */}

      <Link
        href="/projects"
        className="
          fixed left-4 top-20 z-[100]
          inline-flex items-center gap-3
          rounded-full border border-white/25
          bg-[#242323]/70 px-5 py-3
          text-[9px] uppercase tracking-[0.25em]
          text-white/80 backdrop-blur-md
          transition-all duration-500
          hover:-translate-x-1 hover:border-white/60
          hover:bg-white hover:text-black
          sm:left-6 md:left-8 lg:left-16
        "
      >
        <span className="text-sm leading-none">←</span>
        <span>Back To Projects</span>
      </Link>

      <main className="bg-[#242323] text-white">

        {/* 01 — HERO */}

        <section className="relative h-[85svh] min-h-[560px] w-full overflow-hidden bg-[#242323] md:h-[88svh] md:min-h-[620px] lg:h-[100svh] lg:min-h-[680px]">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute bottom-6 left-4 z-10 flex items-center gap-3 sm:bottom-8 sm:left-6 sm:gap-4 md:left-8 lg:left-16">
            <span className="h-px w-12 bg-white/60" />
            <span className="text-[9px] uppercase tracking-[0.3em]">
              Scroll to explore
            </span>
          </div>
        </section>

{/* 02 — PROJECT INFORMATION */}

{isCombined ? (
  <section className="w-full bg-[#242323] px-5 py-20 text-white sm:px-8 md:px-12 lg:px-16 lg:py-28">
    <div className="mx-auto max-w-[1500px]">

      {/* PROJECT DETAILS */}

      <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-b border-white/15 pb-10 md:grid-cols-4">

        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            Location
          </p>
          <p className="mt-3 text-[12px] uppercase tracking-wide sm:text-sm">
            {project.location}
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            Design Style
          </p>
          <p className="mt-3 text-[12px] uppercase tracking-wide sm:text-sm">
            {project.designStyle || "Contemporary"}
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            Status
          </p>
          <p className="mt-3 text-[12px] uppercase tracking-wide sm:text-sm">
            {project.status || "COMPLETED"}
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            Project Type
          </p>
          <p className="mt-3 text-[12px] uppercase tracking-wide sm:text-sm">
            {project.type || "PROJECT"}
          </p>
        </div>

      </div>

      {/* INDIVIDUAL PROJECT DESCRIPTIONS */}

      <div className="pt-14 md:pt-20 lg:pt-24">
        <p className="mb-14 text-[9px] uppercase tracking-[0.4em] text-white/40 md:mb-20">
          Project Overview
        </p>

        <div className="space-y-20 md:space-y-24 lg:space-y-28">
          {project.subProjects?.map((subProject, index) => (
            <div
              key={`${subProject.name}-${index}`}
              className="
                grid grid-cols-1 gap-7
                border-b border-white/15 pb-16
                last:border-0 last:pb-0
                md:grid-cols-[0.34fr_0.66fr]
                md:items-start md:gap-16 md:pb-20
                lg:gap-16 lg:pb-24
              "
            >
              <div className="min-w-0">
                <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-white/40 md:mb-7">
                  {String(index + 1).padStart(2, "0")} — Project
                </p>

                <h2 className="max-w-[520px] text-[clamp(1.65rem,2.5vw,2.5rem)] font-light uppercase leading-[1.18] tracking-[0.015em] text-white">
                  {subProject.name}
                </h2>
              </div>

              <div className="min-w-0">
                {subProject.description && (
                  <p className="max-w-[950px] text-[clamp(1.2rem,2vw,2rem)] font-light leading-[1.6] tracking-[0.005em] text-white/80">
                    {subProject.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  </section>
) : (
  <section className="relative w-full overflow-hidden bg-[#242323] text-white md:h-[480px] md:min-h-0 lg:h-[390px]">

    {/* DESKTOP LAYOUT */}

    <div className="relative hidden h-full w-full items-center md:flex">

      {project.mapImage && (
        <div className="absolute left-1/2 top-1/2 h-[290px] w-[400px] -translate-x-1/2 -translate-y-1/2 bg-[#242323]">
          <Image
            src={project.mapImage}
            alt={`${project.title} location map`}
            fill
            sizes="400px"
            className="object-contain"
          />
        </div>
      )}

      <div className="absolute left-[2%] top-1/2 -translate-y-1/2">
        <p className="text-[12px] uppercase tracking-[0.3em] text-white/50">
          Design Style
        </p>

        <p className="mt-2 text-[15px] font-medium uppercase tracking-[-0.03em]">
          {project.designStyle || "Contemporary"}
        </p>
      </div>

      <div className="absolute right-[20%] top-1/2 -translate-y-1/2">
        <p className="text-[15px] font-medium uppercase leading-[1.05] tracking-[-0.03em]">
          {project.status || "COMPLETED"}
        </p>

        <p className="text-[15px] font-medium uppercase leading-[1.05] tracking-[-0.03em]">
          {project.type || "PROJECT"}
        </p>
      </div>

      <div className="absolute right-[2%] top-1/2 -translate-y-1/2">
        <p className="text-[15px] font-medium uppercase">
          {project.area || ""}
        </p>
      </div>

    </div>


    {/* MOBILE LAYOUT */}

    <div className="flex flex-col px-5 py-10 sm:px-8 sm:py-12 md:hidden">

      {/* MAP */}

      {project.mapImage && (
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[420px]">
          <Image
            src={project.mapImage}
            alt={`${project.title} location map`}
            fill
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-contain"
          />
        </div>
      )}

      {/* PROJECT INFORMATION */}

      <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-7">

        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">
            Design Style
          </p>

          <p className="mt-2 text-[12px] font-medium uppercase tracking-wide">
            {project.designStyle || "Contemporary"}
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">
            Status
          </p>

          <p className="mt-2 text-[12px] font-medium uppercase tracking-wide">
            {project.status || "COMPLETED"}
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">
            Project Type
          </p>

          <p className="mt-2 text-[12px] font-medium uppercase tracking-wide">
            {project.type || "PROJECT"}
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">
            Area
          </p>

          <p className="mt-2 text-[12px] font-medium uppercase tracking-wide">
            {project.area || "—"}
          </p>
        </div>

      </div>
    </div>

  </section>
)}

        {/* 03 — FIRST IMAGE (NORMAL PROJECTS ONLY) */}

        {!isCombined && mainImage && (
          <section
            className="group relative h-[78svh] min-h-[520px] w-full cursor-pointer overflow-hidden bg-[#242323] md:h-[82svh] md:min-h-[620px] lg:h-[110svh] lg:min-h-[750px]"
            onClick={() => openGallery(0)}
          >
            <Image
              src={mainImage}
              alt={`${project.title} — Image 01`}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.02]"
            />

            <div className="absolute inset-0 bg-black/10 transition-colors duration-700 group-hover:bg-black/20" />

            <div className="absolute bottom-6 left-4 z-10 sm:bottom-8 sm:left-6 md:left-8 lg:left-16">
              <p className="text-[9px] uppercase tracking-[0.4em] text-white/60">
                Image 01
              </p>
            </div>
          </section>
        )}

        {/* 04 — SECOND IMAGE + ABOUT (NORMAL PROJECTS ONLY) */}

        {!isCombined && secondImage && (
          <section className="relative min-h-[680px] w-full overflow-hidden bg-[#242323] md:min-h-[760px] lg:min-h-[110svh]">
            <Image
              src={secondImage}
              alt={`${project.title} — Image 02`}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />

            <div className="absolute inset-x-0 top-0 z-10 px-5 pt-16 sm:px-8 sm:pt-24 md:px-10 md:pt-28 lg:px-16 lg:pt-36">
              <div className="mx-auto grid max-w-[1500px] gap-10 md:gap-12 lg:grid-cols-[0.2fr_0.8fr] lg:gap-16">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-white/60">
                    About
                  </p>
                </div>

                <div>
                  {project.description && (
                    <p className="max-w-[850px] text-[clamp(1.2rem,3.5vw,2.2rem)] font-light leading-[1.3] tracking-[-0.015em] text-white md:text-[clamp(1.4rem,2.8vw,2.5rem)] lg:text-[clamp(1.5rem,2.2vw,2.8rem)]">
                      {project.description}
                    </p>
                  )}

                  {project.awards && (
                    <p className="mt-10 max-w-[650px] text-[10px] leading-6 tracking-[0.03em] text-white/55">
                      {project.awards}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 05 — CONCEPT */}

        <section
          ref={conceptSectionRef}
          className="relative flex min-h-[100svh] w-full items-center justify-center overflow-visible bg-[#242323]"
        >
          <div className="relative flex min-h-[100svh] w-full items-center justify-center overflow-visible px-4 sm:px-6 md:px-8 lg:px-12">
            {conceptLines.map((line, lineIndex) => (
              <div
                key={`${line}-${lineIndex}`}
                className="concept-editorial-line absolute left-0 right-0 top-[54%] flex w-full -translate-y-1/2 items-center justify-center px-2 sm:px-4"
              >
                <h2
                  className="mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-center gap-x-[0.22em] gap-y-[0.08em] px-2 text-center font-semibold uppercase leading-[1.04] tracking-[0.005em] text-white text-[clamp(1.35rem,6vw,2.5rem)] sm:text-[clamp(1.7rem,5vw,3rem)] md:text-[clamp(2rem,3.8vw,3.5rem)] lg:text-[clamp(1.8rem,3.2vw,3.8rem)]"
                  style={{
                    fontWeight: 560,
                    wordSpacing: "0.04em",
                  }}
                >
                  {line.split(" ").map((word, wordIndex) => (
                    <span
                      key={`${word}-${wordIndex}`}
                      className="inline-flex max-w-full whitespace-nowrap"
                    >
                      {Array.from(word).map((char, charIndex) => (
                        <span
                          key={`${word}-${charIndex}`}
                          className="concept-char inline-block"
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                  ))}
                </h2>
              </div>
            ))}

            <div
              aria-hidden="true"
              className="invisible flex w-full max-w-[1500px] flex-wrap items-center justify-center gap-x-[0.22em] gap-y-[0.08em] px-2 text-center uppercase leading-[1.04] tracking-[0.005em] text-[clamp(1.35rem,6vw,2.5rem)] sm:text-[clamp(1.7rem,5vw,3rem)] md:text-[clamp(2rem,3.8vw,3.5rem)] lg:text-[clamp(1.8rem,3.2vw,3.8rem)]"
            >
              {conceptLines[0].split(" ").map((word, wordIndex) => (
                <span
                  key={`spacer-word-${wordIndex}`}
                  className="whitespace-nowrap"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — EXECUTION (NORMAL PROJECTS ONLY) */}

        {!isCombined && (
          <section className="relative min-h-[420px] w-full bg-[#242323] md:min-h-[500px] lg:min-h-[460px]">
            <div className="mx-auto grid min-h-[420px] max-w-[1920px] grid-cols-1 md:min-h-[500px] lg:min-h-[460px] lg:grid-cols-2">
              <div />

              <div className="flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-16 lg:py-12 xl:px-24">
                <p className="mb-6 text-[9px] uppercase tracking-[0.4em] text-white/40">
                  03 — Execution
                </p>

                <h2 className="text-[clamp(2.8rem,12vw,4.5rem)] font-light uppercase leading-[0.9] tracking-[-0.045em] md:text-[clamp(3.5rem,7vw,5rem)] lg:text-[clamp(3.5rem,5.5vw,6rem)]">
                  Execution
                </h2>

                <p className="mt-8 max-w-[650px] text-[11px] font-normal uppercase leading-[1.7] tracking-[0.01em] text-white/70 sm:text-[12px] md:mt-9 md:text-[13px] lg:mt-10 lg:text-[14px] lg:leading-[1.65]">
                  {project.execution ||
                    "The architectural composition is organized around a restrained sequence of volumes, allowing movement, light, proportion and material to define the experience."}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 07 — COMPOSITION IMAGE (NORMAL PROJECTS ONLY) */}

        {!isCombined && compositionImage && (
          <section
            className="group relative h-[72svh] min-h-[500px] w-full cursor-pointer overflow-hidden bg-[#242323] md:h-[78svh] md:min-h-[600px] lg:h-[95svh] lg:min-h-[650px]"
            onClick={() => openGallery(2)}
          >
            <Image
              src={compositionImage}
              alt={`${project.title} — Composition`}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.02]"
            />

            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute bottom-6 left-4 z-10 sm:bottom-8 sm:left-6 md:left-8 lg:left-16">
              <p className="text-[9px] uppercase tracking-[0.4em] text-white/60">
                Composition
              </p>
            </div>
          </section>
        )}

        {/* 09 — GALLERY */}

        {gridImages.length > 0 && (
          <section className="w-full bg-[#242323] px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8 lg:py-24">
            <div className="mb-10 flex items-end justify-between px-1 sm:mb-14">
              <div>
                <p className="mb-3 text-[9px] uppercase tracking-[0.4em] text-white/40">
                  05 — Gallery
                </p>

                <h2 className="text-[clamp(2.8rem,5vw,5rem)] font-light uppercase leading-[0.9] tracking-[-0.05em]">
                  The Collection
                </h2>
              </div>

              <p className="hidden text-[9px] uppercase tracking-[0.25em] text-white/40 sm:block">
                {String(gridImages.length).padStart(2, "0")} Images
              </p>
            </div>

            <div className="mx-auto grid w-full max-w-[1920px] grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:grid-cols-3 lg:gap-4">
              {gridImages.map((image, index) => {
                const galleryIndex = index + galleryOffset;

                return (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => openGallery(galleryIndex)}
                    className="group relative aspect-[7/7] w-full overflow-hidden bg-[#242323] text-left"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} — Gallery ${galleryIndex + 1}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
                    />

                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

                    <div className="absolute bottom-3 left-3 text-[8px] uppercase tracking-[0.3em] text-white/0 transition-opacity duration-500 group-hover:text-white/80 sm:bottom-4 sm:left-4">
                      {String(galleryIndex + 1).padStart(2, "0")}
                    </div>

                    <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/0 text-xs text-white/0 transition-all duration-500 group-hover:border-white/50 group-hover:text-white sm:right-4 sm:top-4">
                      ↗
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mt-6 flex max-w-[1920px] items-center justify-between border-t border-white/10 pt-4">
              <p className="text-[8px] uppercase tracking-[0.3em] text-white/35">
                Click any image to explore
              </p>

              <p className="text-[8px] uppercase tracking-[0.3em] text-white/35">
                {gridImages.length} — Images
              </p>
            </div>
          </section>
        )}

        {/* 10 — FULLSCREEN GALLERY */}

        {galleryOpen && gallery.length > 0 && (
          <div className="fixed inset-0 z-[9999] bg-black">
            <button
              type="button"
              onClick={() => setGalleryOpen(false)}
              className="absolute right-4 top-4 z-50 text-[9px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-white sm:right-6 sm:top-6 md:right-8 md:top-8 lg:right-10 lg:top-10"
            >
              Close
            </button>

            <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 md:p-10 lg:p-16">
              <Image
                src={gallery[activeImage]}
                alt={`${project.title} — Image ${activeImage + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              aria-label="Previous image"
              onClick={() => {
                setActiveImage((current) =>
                  current === 0 ? gallery.length - 1 : current - 1
                );
              }}
              className="absolute left-3 top-1/2 z-50 -translate-y-1/2 text-2xl text-white/60 transition-all hover:-translate-x-1 hover:text-white sm:left-6 md:left-8 lg:left-10 lg:text-3xl"
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={() => {
                setActiveImage((current) =>
                  current === gallery.length - 1 ? 0 : current + 1
                );
              }}
              className="absolute right-3 top-1/2 z-50 -translate-y-1/2 text-2xl text-white/60 transition-all hover:translate-x-1 hover:text-white sm:right-6 md:right-8 lg:right-10 lg:text-3xl"
            >
              →
            </button>

            <div className="absolute bottom-6 left-1/2 z-50 -translate-x-1/2 text-[9px] uppercase tracking-[0.3em] text-white/50">
              {String(activeImage + 1).padStart(2, "0")} /{" "}
              {String(gallery.length).padStart(2, "0")}
            </div>
          </div>
        )}

        {/* 11 — START PROJECT */}

        <Link
          href="/contact"
          className="group relative block min-h-[560px] w-full overflow-hidden bg-[#242323] text-white md:min-h-[620px] lg:min-h-[680px]"
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <p className="w-full whitespace-nowrap text-center text-[clamp(4.5rem,18vw,10rem)] font-medium uppercase leading-none tracking-[-0.035em] text-white/[0.07] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02] md:text-[clamp(6rem,14vw,14rem)] lg:text-[clamp(6rem,17vw,20rem)]">
              LET&apos;S TALK
            </p>
          </div>

          <div className="absolute right-6 top-10 flex items-center gap-3 sm:right-10 lg:right-16">
            <span className="h-px w-8 bg-white/30" />

            <span className="text-[8px] uppercase tracking-[0.35em] text-white/45">
              New Project
            </span>
          </div>

          <div className="relative z-10 flex min-h-[560px] flex-col items-center justify-center px-5 text-center md:min-h-[620px] lg:min-h-[680px]">
            <p className="mb-7 text-[9px] uppercase tracking-[0.4em] text-white/45">
              Start a conversation
            </p>

            <p className="mt-8 max-w-[430px] text-[10px] uppercase leading-[1.5] tracking-[0.08em] text-white/45">
              Have a space, idea, or vision in mind?
              <br />
              Let&apos;s turn it into something meaningful.
            </p>

            <div className="mt-10 flex items-center gap-4 rounded-full border border-white/20 px-5 py-3 transition-all duration-500 group-hover:border-white/50 group-hover:bg-white group-hover:text-black">
              <span className="text-[9px] uppercase tracking-[0.2em]">
                Start Project
              </span>

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black transition-all duration-500 group-hover:translate-x-1 group-hover:bg-black group-hover:text-white">
                ↗
              </span>
            </div>
          </div>

          <div className="absolute bottom-8 left-6 flex items-center gap-3 sm:left-10 lg:left-16">
            <span className="h-px w-8 bg-white/30" />

            <span className="text-[8px] uppercase tracking-[0.3em] text-white/35">
              Your vision / Our craft
            </span>
          </div>

          <div className="absolute bottom-8 right-6 text-[11px] text-white/30 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white sm:right-10 lg:right-16">
            ↗
          </div>
        </Link>

        {/* 12 — FOOTER */}

        <Footer />
      </main>
    </>
  );
}
