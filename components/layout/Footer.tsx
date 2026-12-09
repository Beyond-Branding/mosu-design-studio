
"use client";

import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative bg-[#242323] text-white">
      <div className="mx-auto flex min-h-[380px] max-w-[1900px] flex-col justify-between px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16">

        {/* TOP SECTION */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">

          <p className="max-w-[650px] text-[11px] leading-[1.8] text-white/60 sm:text-[13px] sm:leading-6">
            Please be informed that the intellectual property rights to all
            photos, designs and other materials on this Site belong to MOSU 
            Design Studio. You may request permission to use them by contacting us.
          </p>

          {/* SOCIAL ICONS */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <SocialIcon
              href="https://www.instagram.com/mosudesignstudio/"
              label="Instagram"
              icon={<FaInstagram size={15} />}
            />

            <SocialIcon
              href="https://facebook.com"
              label="Facebook"
              icon={<FaFacebookF size={15} />}
            />
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-12 border-t border-white/15 pt-7 lg:mt-14 lg:border-0 lg:pt-0">

          {/* LINKS */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4 text-[9px] font-medium tracking-[0.07em] text-white/70 sm:gap-x-7 sm:text-[10px] lg:mb-8">
            <Link href="/privacy" className="transition-colors duration-300 hover:text-white">
              PRIVACY POLICY
            </Link>

            <Link href="/terms" className="transition-colors duration-300 hover:text-white">
              TERMS OF USE
            </Link>


            <Link href="/contact" className="transition-colors duration-300 hover:text-white">
              CONTACT US
            </Link>
          </nav>

          {/* COPYRIGHT + CREDIT */}
          <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center text-[9px] font-medium tracking-[0.06em] text-white/55 sm:text-[10px] lg:mt-0 lg:flex-row lg:text-left">

            <p>
              © {new Date().getFullYear()} MOSU DESIGN STUDIO . ALL RIGHTS RESERVED.
            </p>

            <p>
              DESIGNED AND DEVELOPED BY BEYOND BRANDINGG
            </p>

          </div>
        </div>
      </div>
    </footer>
  );
}

/* SOCIAL ICON */

function SocialIcon({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="
        flex h-10 w-10 items-center justify-center
        rounded-full bg-white text-black
        transition-transform duration-300
        hover:scale-105
      "
    >
      {icon}
    </Link>
  );
}
