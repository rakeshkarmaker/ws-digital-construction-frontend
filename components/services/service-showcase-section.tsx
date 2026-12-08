import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConsultationDialog } from "@/components/home/consultation-dialog";
import { SERVICE_SHOWCASE } from "@/components/home/site-data";

export function ServiceShowcaseSection() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col divide-y divide-border/50 px-4 sm:px-8 lg:divide-y-0 lg:px-16 xl:px-[150px]">
        {SERVICE_SHOWCASE.map((service) => {
          const isImageRight = service.imagePosition === "right";
          return (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-[80px] xl:gap-[84px]"
            >
              <div
                className={cn(
                  "relative aspect-[768/528] w-full overflow-hidden rounded-[16px] bg-muted",
                  isImageRight && "lg:order-last"
                )}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col items-start gap-8 lg:gap-10">
                <div className="flex flex-col gap-[18px]">
                  <p className="text-xl leading-[1.5] text-primary sm:text-2xl">
                    {service.numberLabel}
                  </p>
                  <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px]">
                    {service.title}
                  </h2>
                  <p className="text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
                    {service.description}
                  </p>
                </div>

                <ul className="grid w-full max-w-[590px] grid-cols-1 gap-[15px] sm:grid-cols-2">
                  {service.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Card className="rounded-[10px] border border-border/60 bg-card py-3 ring-0 shadow-[0px_2px_5px_rgba(0,0,0,0.08)]">
                        <CardContent className="flex items-center gap-2.5 px-4">
                          <CheckIcon
                            className="size-4 shrink-0 text-primary"
                            strokeWidth={2.5}
                          />
                          <span className="text-sm font-medium leading-[1.5] text-foreground">
                            {highlight}
                          </span>
                        </CardContent>
                      </Card>
                    </li>
                  ))}
                </ul>

                <ConsultationDialog
                  defaultServiceId={service.id}
                  trigger={
                    <Button
                      variant="ghost"
                      className="h-auto gap-2.5 px-2 py-2 text-lg font-medium text-primary hover:bg-brand-tint/50 hover:text-primary sm:text-xl"
                    >
                      <span>Request this service</span>
                      <Image
                        src="/icons/arrow-forward.svg"
                        alt=""
                        aria-hidden="true"
                        width={24}
                        height={24}
                        className="shrink-0"
                      />
                    </Button>
                  }
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
