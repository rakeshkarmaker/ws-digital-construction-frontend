import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ABOUT_EXPERTISE } from "@/components/home/site-data";

export function ExpertiseSection() {
  return (
    <section className="w-full bg-background py-14 sm:py-16 lg:py-[60px]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-4 sm:px-8 lg:gap-14 lg:px-16 xl:px-[150px]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-3 text-center">
          <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px]">
            Our Expertise
          </h2>
          <p className="text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
            Core technical disciplines supporting active construction jobsites
            and facility records.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {ABOUT_EXPERTISE.map((item) => (
            <Link
              key={item.id}
              href={`/services#${item.serviceId}`}
              className="group rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Card className="h-full rounded-[10px] border border-border bg-card py-9 ring-0 transition-shadow group-hover:shadow-md">
                <CardHeader className="gap-6 px-6">
                  <div className="flex h-[50px] w-[57px] items-center justify-center rounded-[10px] bg-brand-tint p-2.5">
                    <Image
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <CardTitle className="text-xl font-medium leading-[1.4] text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-[1.5] text-muted-foreground sm:text-lg">
                      {item.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
