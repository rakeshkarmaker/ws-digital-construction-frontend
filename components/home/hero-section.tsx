import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ConsultationDialog } from "./consultation-dialog";
import { HERO_HIGHLIGHTS } from "./site-data";

export function HeroSection() {
  return (
    <section
      id="home"
      className="w-full bg-background py-12 sm:py-16 lg:py-[120px]"
    >
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-8 lg:px-16 xl:px-[150px]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-[38px]">
            <div className="flex flex-col gap-[18px]">
              <h1 className="max-w-[825px] text-4xl leading-[1.25] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[54px] lg:leading-[1.3] xl:text-[64px] xl:leading-[1.35]">
                Your Project. Your Progress. Your Digital View.
              </h1>
              <p className="max-w-[743px] text-lg leading-[1.5] text-muted-foreground sm:text-xl lg:text-2xl">
                Keep your team informed with accessible 3D site scans,
                construction measurements, and visual progress documentation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <ConsultationDialog
                trigger={
                  <Button
                    size="xl"
                    className="h-auto px-5 py-3 text-base sm:text-lg font-normal"
                  >
                    Request a Consultation
                  </Button>
                }
              />
              <Button
                variant="outline-primary"
                size="xl"
                className="h-auto px-5 py-3 text-base sm:text-lg font-normal"
                nativeButton={false}
                render={<Link href="/services" />}
              >
                Shop Collection
              </Button>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {HERO_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 py-1 text-base leading-[1.5] text-muted-foreground sm:text-lg"
              >
                <Image
                  src="/icons/checkmark-circle.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[700/454] w-full overflow-hidden rounded-[16px] bg-muted">
          <Image
            src="/images/hero-3d-scan.png"
            alt="Illuminated 3D digital wireframe overlay mapped onto a multi-story building under construction"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
