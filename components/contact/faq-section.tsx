"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT_FAQS } from "@/components/home/site-data";

export function FaqSection() {
  return (
    <section className="w-full bg-background py-14 sm:py-20 lg:py-[72px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-4 sm:px-8">
        <h2 className="text-center text-3xl leading-[1.35] font-semibold tracking-tight text-foreground sm:text-4xl xl:text-[48px]">
          Frequently Asked Questions
        </h2>

        <Accordion defaultValue={["faq-1"]} className="flex flex-col gap-5">
          {CONTACT_FAQS.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="rounded-[10px] border border-border bg-card px-4 py-2 sm:px-6"
            >
              <AccordionTrigger className="items-center py-4 text-lg font-medium leading-[1.5] text-foreground hover:no-underline sm:text-2xl">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-base leading-[1.6] text-muted-foreground sm:text-lg">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
