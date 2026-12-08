"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConsultationDialog } from "./consultation-dialog";
import { SERVICES, type ServiceItem } from "./site-data";

export function ServicesSection() {
  const [selectedService, setSelectedService] =
    React.useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      className="w-full bg-background py-14 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-4 sm:px-8 lg:px-16 xl:px-[150px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl leading-[1.35] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px]">
            Our Services
          </h2>
          <Button
            variant="ghost"
            className="h-auto px-2 py-1 text-lg font-normal text-muted-foreground hover:text-primary sm:text-2xl"
            nativeButton={false}
            render={<Link href="/services" />}
          >
            See all
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service) => (
            <Card
              key={service.id}
              className="flex h-full flex-col justify-between gap-0 overflow-hidden rounded-[10px] border border-border bg-card py-0 ring-0 transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[388/353] w-full overflow-hidden bg-muted">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <CardHeader className="gap-3 px-6 pt-6 pb-4">
                  <CardTitle className="text-xl font-medium leading-[1.4] text-foreground sm:text-2xl">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-[1.5] text-muted-foreground sm:text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="mt-auto border-t border-border bg-card px-6 py-4">
                  <Button
                    variant="ghost"
                    className="h-auto w-full justify-between px-0 py-0 text-lg font-medium text-primary hover:bg-transparent hover:text-primary/80 sm:text-xl"
                    onClick={() => setSelectedService(service)}
                  >
                    <span>View Details</span>
                    <Image
                      src="/icons/arrow-forward.svg"
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                  </Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog
        open={Boolean(selectedService)}
        onOpenChange={(open) => {
          if (!open) setSelectedService(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedService ? (
            <div className="flex flex-col gap-5">
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold">
                  {selectedService.title}
                </DialogTitle>
                <DialogDescription className="text-base">
                  {selectedService.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4">
                <p className="text-sm font-medium text-foreground">
                  Included deliverables
                </p>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  {selectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setSelectedService(null)}
                >
                  Close
                </Button>
                <ConsultationDialog
                  defaultServiceId={selectedService.id}
                  trigger={<Button>Request a Consultation</Button>}
                />
              </DialogFooter>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
