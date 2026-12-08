import Image from "next/image";

export function AboutStorySection() {
  return (
    <section className="w-full bg-background py-14 sm:py-20 lg:py-[80px]">
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-1 items-start gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-16 xl:gap-[84px] xl:px-[150px]">
        <div className="relative aspect-[768/528] w-full overflow-hidden rounded-[16px] bg-muted">
          <Image
            src="/images/about-blueprint.png"
            alt="Construction specialist reviewing digital plans on a tablet inside a multi-story concrete structure"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className="text-3xl leading-[1.35] font-normal tracking-tight text-foreground sm:text-4xl xl:text-[40px] xl:leading-[1.4]">
            Transforming Physical Spaces into Digital Records
          </h2>
          <div className="flex flex-col gap-6 text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
            <p>
              WS Digital (WS Digital Construction) specializes in 3D
              construction scanning and digital documentation. We help
              construction companies and project professionals capture,
              organize, and access important jobsite information through modern
              digital solutions.
            </p>
            <p>
              From early-stage structural framing to final interior closeout,
              our documentation gives project teams dependable records they can
              inspect remotely at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
