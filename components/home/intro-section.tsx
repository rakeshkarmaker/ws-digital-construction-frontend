import Image from "next/image";

import { Card, CardContent } from "@/components/ui/card";
import { INTRO_STATS } from "./site-data";

export function IntroSection() {
  return (
    <section
      id="about"
      className="w-full bg-background py-14 sm:py-20 lg:py-[110px]"
    >
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-16 xl:gap-[84px] xl:px-[150px]">
        <div className="relative pb-10 sm:pb-8">
          <div className="relative aspect-[768/528] w-full overflow-hidden rounded-[16px] bg-muted">
            <Image
              src="/images/intro-onsite.png"
              alt="Construction specialist capturing on-site visual documentation with camera equipment"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </div>

          <Card className="relative z-10 mx-4 -mt-12 rounded-[16px] border border-border bg-card py-5 ring-0 shadow-sm sm:mx-0 sm:ml-8 sm:max-w-[433px] lg:ml-[50px]">
            <CardContent className="flex flex-col gap-1.5 px-6 sm:px-[30px]">
              <p className="text-base font-medium leading-[1.5] text-primary sm:text-lg">
                On-Site Capture
              </p>
              <p className="text-lg leading-[1.5] text-muted-foreground sm:text-2xl">
                From physical site to digital record
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-[18px]">
            <p className="text-xl leading-[1.5] text-primary sm:text-2xl">
              Introduction
            </p>
            <h2 className="text-3xl leading-[1.3] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px] xl:leading-[1.35]">
              A Smarter Way to Document Construction Projects
            </h2>
            <p className="text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
              WS Digital transforms physical construction environments into
              accessible digital records. From interactive 3D scans to project
              measurements and progress documentation, we help construction
              professionals stay informed and connected to their projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-9">
            {INTRO_STATS.map((stat) => (
              <Card
                key={stat.label}
                className="rounded-[10px] border border-border bg-card py-6 ring-0"
              >
                <CardContent className="flex flex-col gap-1.5 px-5">
                  <p className="text-2xl font-medium leading-[1.5] text-primary sm:text-[32px]">
                    {stat.value}
                  </p>
                  <p className="text-lg leading-[1.5] text-muted-foreground sm:text-2xl">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
