import Image from "next/image";
import { cn } from "cn";

import { PROCESS_STEPS, type ProcessStep } from "./site-data";

interface ProcessSectionProps {
  steps?: ProcessStep[];
  eyebrow?: string;
  title?: string;
  description?: string;
  variant?: "default" | "tinted";
  columns?: 4 | 5;
}

export function ProcessSection({
  steps = PROCESS_STEPS,
  eyebrow = "Process",
  title = "How It Works",
  description = "A simple, proven four-step workflow takes your project from physical site to secured digital record.",
  variant = "default",
  columns = 4,
}: ProcessSectionProps) {
  return (
    <section
      id="process"
      className={cn(
        "w-full py-14 sm:py-20 lg:py-[90px]",
        variant === "tinted" ? "bg-surface-tint" : "bg-background"
      )}
    >
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-4 sm:px-8 lg:gap-16 lg:px-16 xl:px-[150px]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-2 text-center">
          <p className="text-xl leading-[1.5] text-primary sm:text-2xl">
            {eyebrow}
          </p>
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px]">
              {title}
            </h2>
            <p className="text-lg leading-[1.5] text-muted-foreground sm:text-xl xl:text-2xl">
              {description}
            </p>
          </div>
        </div>

        <ol
          className={cn(
            "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-5",
            columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          )}
        >
          {steps.map((step) => (
            <li
              key={step.id}
              className="relative flex flex-col gap-6 px-2 py-4 sm:px-4 lg:px-4 lg:py-8"
            >
              <div className="relative flex items-center">
                <div className="flex h-[50px] w-[57px] shrink-0 items-center justify-center rounded-[10px] bg-brand-tint p-2.5">
                  <Image
                    src={step.icon}
                    alt=""
                    aria-hidden="true"
                    width={step.iconWidth}
                    height={step.iconHeight}
                    className="shrink-0"
                  />
                </div>

                {step.connector ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-[61px] hidden -translate-y-1/2 lg:block lg:w-[calc(100%+20px-44px)]"
                  >
                    <Image
                      src={step.connector.src}
                      alt=""
                      width={step.connector.width}
                      height={step.connector.height}
                      className="h-[11px] w-full object-fill"
                    />
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium leading-[1.4] text-foreground sm:text-2xl">
                  {step.title}
                </h3>
                <p className="text-base leading-[1.5] text-muted-foreground sm:text-xl">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
