import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ABOUT_PILLARS } from "@/components/home/site-data";

export function MissionVisionSection() {
  return (
    <section className="w-full bg-surface-tint py-14 sm:py-20 lg:py-[90px]">
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-1 gap-6 px-4 sm:px-8 lg:grid-cols-2 lg:px-16 xl:px-[150px]">
        {ABOUT_PILLARS.map((pillar) => (
          <Card
            key={pillar.id}
            className="rounded-[10px] border border-border/40 bg-card py-10 shadow-[0px_0px_4px_rgba(0,0,0,0.12)] ring-0 sm:py-12"
          >
            <CardHeader className="px-6 sm:px-8">
              <CardTitle className="text-3xl leading-[1.35] font-normal text-foreground sm:text-4xl xl:text-[40px]">
                {pillar.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 sm:px-8">
              <CardDescription className="text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
                {pillar.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
