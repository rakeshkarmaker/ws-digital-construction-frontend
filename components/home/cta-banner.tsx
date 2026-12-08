import { Button } from "@/components/ui/button";
import { ConsultationDialog } from "./consultation-dialog";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Ready to Digitally Document Your Next Project?",
  description = "Let WS Digital help you capture and manage your construction project with modern digital documentation solutions.",
}: CtaBannerProps) {
  return (
    <section className="w-full bg-background pb-14 pt-8 sm:pb-20 lg:pb-[60px] lg:pt-[60px]">
      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-8 lg:px-16 xl:px-[150px]">
        <div className="flex flex-col items-center justify-center gap-10 rounded-[20px] bg-navy px-6 py-14 text-center text-navy-foreground sm:px-12 lg:py-[60px]">
          <div className="flex max-w-[941px] flex-col items-center gap-3">
            <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-navy-foreground sm:text-4xl xl:text-[48px]">
              {title}
            </h2>
            <p className="text-lg leading-[1.5] text-navy-muted sm:text-xl xl:text-2xl">
              {description}
            </p>
          </div>

          <ConsultationDialog
            trigger={
              <Button
                variant="surface"
                size="xl"
                className="h-auto w-full max-w-[260px] px-6 py-3 text-base font-normal sm:text-lg"
              >
                Request a Consultation
              </Button>
            }
          />
        </div>
      </div>
    </section>
  );
}
