import Image from "next/image";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="relative flex min-h-[230px] w-full items-center overflow-hidden bg-brand-tint">
      <Image
        src="/images/services-banner.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/45 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-[1920px] flex-col gap-2 px-4 py-12 sm:px-8 lg:px-16 xl:px-[150px]">
        <p className="text-xs font-extrabold tracking-[0.2em] text-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="text-3xl leading-[1.2] font-extrabold tracking-tight text-foreground sm:text-[42px]">
          {title}
        </h1>
        <p className="max-w-[706px] pt-1 text-sm leading-[1.5] text-foreground/90 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
