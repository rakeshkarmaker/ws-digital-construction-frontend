import Image from "next/image";
import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import {
  FOOTER_CONTACT,
  FOOTER_SOCIALS,
  NAV_ITEMS,
  SERVICES,
} from "./site-data";

export function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-footer font-serif-footer text-footer-foreground"
    >
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-4 pt-16 pb-10 sm:px-8 lg:gap-16 lg:px-16 lg:pt-[82px] lg:pb-12 xl:px-[150px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-12 xl:gap-[81px]">
          <div className="flex flex-col gap-4">
            <Image
              src="/images/logo-light.png"
              alt="WS Digital Construction"
              width={296}
              height={98}
              className="h-[82px] w-auto self-start object-contain sm:h-[98px]"
            />
            <p className="max-w-[400px] px-1 text-base leading-[1.5] text-footer-muted sm:text-lg">
              WS Digital Construction provides advanced 3D construction scanning
              and digital documentation solutions, helping teams capture,
              explore, and manage project progress with greater clarity and
              accuracy.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="rounded-md opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Image
                    src={social.icon}
                    alt=""
                    aria-hidden="true"
                    width={36}
                    height={36}
                    className="size-9"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="px-2 py-2 text-2xl leading-[1.5] text-footer-foreground">
              Quick Links
            </h2>
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-md px-2 py-1.5 text-base leading-[1.5] text-footer-muted transition-colors hover:text-footer-foreground sm:text-lg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="px-2 py-2 text-2xl leading-[1.5] text-footer-foreground">
              Services
            </h2>
            <ul className="flex flex-col gap-1">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex rounded-md px-2 py-1.5 text-base leading-[1.5] text-footer-muted transition-colors hover:text-footer-foreground sm:text-lg"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="px-2 py-2 text-2xl leading-[1.5] text-footer-foreground">
              Contact
            </h2>
            <ul className="flex flex-col gap-1">
              {FOOTER_CONTACT.map((entry) => (
                <li
                  key={entry.label}
                  className="flex items-start gap-2.5 px-2 py-1.5 text-base leading-[1.5] text-footer-muted sm:text-lg"
                >
                  <Image
                    src={entry.icon}
                    alt=""
                    aria-hidden="true"
                    width={entry.width}
                    height={entry.height}
                    className="mt-1 shrink-0"
                  />
                  {entry.href ? (
                    <a
                      href={entry.href}
                      className="transition-colors hover:text-footer-foreground"
                    >
                      {entry.label}
                    </a>
                  ) : (
                    <span>{entry.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10" />

        <p className="text-center text-lg leading-[1.5] text-footer-foreground sm:text-2xl">
          © 2026 WS Digital Construction. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
