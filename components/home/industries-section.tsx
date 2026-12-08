import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { INDUSTRIES } from "./site-data";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="w-full bg-background py-14 sm:py-20 lg:py-[90px]"
    >
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-4 sm:px-8 lg:gap-16 lg:px-16 xl:px-[150px]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-2 text-center">
          <p className="text-xl leading-[1.5] text-primary sm:text-2xl">
            Who We Serve
          </p>
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px]">
              Industries We Support
            </h2>
            <p className="text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
              Documentation solutions shaped around the way construction teams
              actually work.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-[22px]">
          {INDUSTRIES.map((industry) => (
            <Card
              key={industry.id}
              className="justify-center rounded-[16px] border border-border border-l-[5px] border-l-brand-accent bg-card py-10 ring-0 sm:py-12"
            >
              <CardHeader className="gap-3 px-6 sm:px-[25px]">
                <CardTitle className="text-xl font-medium leading-[1.5] text-foreground sm:text-2xl">
                  {industry.title}
                </CardTitle>
                <CardDescription className="max-w-[684px] text-base leading-[1.5] text-muted-foreground sm:text-xl">
                  {industry.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
