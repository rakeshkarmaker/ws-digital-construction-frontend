import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WHY_FEATURES } from "./site-data";

export function WhyChooseSection() {
  return (
    <section className="w-full bg-navy py-16 text-navy-foreground sm:py-20 lg:py-[96px]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-4 sm:px-8 lg:gap-16 lg:px-16 xl:px-[150px]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-2 text-center">
          <p className="text-xl leading-[1.5] text-navy-muted sm:text-2xl">
            Why WS Digital
          </p>
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-navy-foreground sm:text-4xl xl:text-[48px]">
              Why Choose WS Digital?
            </h2>
            <p className="text-lg leading-[1.5] text-navy-muted sm:text-xl xl:text-2xl">
              Built for construction teams that rely on accurate records,
              immersive site visuals, and secure remote access.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[21px]">
          {WHY_FEATURES.map((feature) => (
            <Card
              key={feature.id}
              className="rounded-[10px] border-0 bg-navy-card py-10 text-navy-foreground ring-0 lg:py-[52px]"
            >
              <CardHeader className="gap-7 px-6">
                <div className="flex h-[50px] w-[57px] items-center justify-center rounded-[10px] bg-navy p-2.5">
                  <Image
                    src={feature.icon}
                    alt=""
                    aria-hidden="true"
                    width={feature.iconWidth}
                    height={feature.iconHeight}
                    className="shrink-0"
                  />
                </div>
                <CardTitle className="text-xl font-medium leading-[1.5] text-navy-foreground sm:text-2xl">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-0">
                <CardDescription className="text-base leading-[1.5] text-navy-muted sm:text-lg">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
