
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, ArrowLeft } from "lucide-react";
import Image from "next/image";

function NavItem({
  href,
  text,
}: {
  href: string;
  text: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block h-5 overflow-hidden text-white"
    >
      <span className="block uppercase tracking-[0.18em] transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:-translate-y-full">
        {text}
      </span>

      <span className="absolute left-0 top-full block uppercase tracking-[0.18em] transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:-translate-y-full">
        {text}
      </span>
    </Link>
  );
}

interface NavbarProps {
  backLink?: {
    href: string;
    label: string;
  };
}

export default function Navbar({ backLink }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else if (backLink) {
      router.push(backLink.href);
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[999]">
        {/* Top Gradient */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/65 via-black/25 to-transparent" />

        <div className="relative mx-auto flex h-24 max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">

          {/* DESKTOP LEFT NAVIGATION */}
          <nav className="hidden items-center gap-14 text-[13px] font-medium lg:flex">
            <NavItem href="/projects" text="PROJECTS" />
            <NavItem href="/services" text="PRODUCTS" />
          </nav>

          {/* MOBILE BACK BUTTON */}
          {backLink && (
            <button
              type="button"
              onClick={handleBack}
              aria-label={backLink.label || "Go back"}
              className="
                fixed
                left-3
                top-7
                z-20
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-white/25
                bg-[#242323]/70
                text-white/80
                backdrop-blur-md
                transition-all
                duration-500
                hover:-translate-x-1
                hover:border-white/60
                hover:bg-white
                hover:text-black
                sm:left-6
                lg:hidden
              "
            >
              <ArrowLeft className="h-5 w-5 shrink-0" />
            </button>
          )}

          {/* CENTER LOGO */}
          <Link
            href="/"
            className="
              absolute
              left-1/2
              top-1/2
              flex
              -translate-x-1/2
              -translate-y-1/2
              flex-col
              items-center
            "
          >
            <Image
              src="https://res.cloudinary.com/i1hfhoaw/image/upload/v1789740555/text_3_hdcwme.png"
              alt="MOSU Logo"
              width={140}
              height={45}
              priority
              className="h-8 w-auto sm:h-9 lg:h-10"
            />

            <span className="mt-1.5 whitespace-nowrap text-[7px] font-light uppercase tracking-[0.38em] text-[#D9A65A] sm:text-[8px]">
              BE - BeSpoke
            </span>
          </Link>

          {/* DESKTOP RIGHT NAVIGATION */}
          <nav className="ml-auto hidden items-center gap-14 text-[13px] font-medium lg:flex">
            <NavItem href="/contact" text="CONTACT" />
            <NavItem href="/about" text="ABOUT" />
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="
              ml-auto
              flex
              h-10
              w-10
              items-center
              justify-center
              text-white
              lg:hidden
            "
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed inset-0 z-[1000] bg-[#111]
          transition-all duration-500
          ${
            open
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-full opacity-0"
          }
        `}
      >
        <div className="flex h-24 items-center justify-between px-6">
          <Link href="/" onClick={() => setOpen(false)}>
            <Image
              src="https://res.cloudinary.com/i1hfhoaw/image/upload/v1789740555/text_3_hdcwme.png"
              alt="MOSU Logo"
              width={140}
              height={45}
              className="h-9 w-auto"
            />
          </Link>

          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={34} className="text-white" />
          </button>
        </div>

        <nav className="mt-20 flex flex-col items-center gap-10">
          {[
            { href: "/projects", label: "Projects" },
            { href: "/services", label: "Products" },
            { href: "/contact", label: "Contact" },
            { href: "/about", label: "About" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-4xl font-light uppercase tracking-wide text-white transition duration-300 hover:translate-x-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
