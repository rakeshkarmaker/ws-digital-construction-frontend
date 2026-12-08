"use client";

import * as React from "react";
import Image from "next/image";
import { CheckCircle2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_DETAILS, PROJECT_TYPES, SERVICES } from "@/components/home/site-data";

const SERVICE_OPTIONS = [
  { label: "Select", value: null },
  ...SERVICES.map((service) => ({
    label: service.title,
    value: service.id,
  })),
];

export function ContactSection() {
  const [fullName, setFullName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [projectType, setProjectType] = React.useState<string | null>(null);
  const [location, setLocation] = React.useState("");
  const [serviceId, setServiceId] = React.useState<string | null>(null);
  const [description, setDescription] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !email.trim() ||
      !phone.trim() ||
      !projectType ||
      !location.trim() ||
      !serviceId
    ) {
      setError("Complete all required fields marked with * before submitting.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setFullName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setProjectType(null);
    setLocation("");
    setServiceId(null);
    setDescription("");
    setError(null);
  }

  return (
    <section className="w-full bg-surface-tint py-14 sm:py-20 lg:py-[80px]">
      <div className="mx-auto grid w-full max-w-[1626px] grid-cols-1 items-start gap-8 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1fr)] lg:gap-[50px] lg:px-16 xl:px-[150px]">
        <Card className="rounded-[16px] border-0 bg-card py-10 shadow-xs ring-0 sm:py-12">
          <CardHeader className="gap-3 px-6 sm:px-11">
            <p className="text-xs font-extrabold tracking-[0.22em] text-primary uppercase">
              Contact Details
            </p>
            <CardTitle className="text-3xl leading-[1.25] font-extrabold text-foreground sm:text-[35px]">
              Contact Us
            </CardTitle>
            <CardDescription className="text-base leading-[1.7] text-muted-foreground">
              Reach our project coordination team directly during business
              hours.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pt-4 sm:px-11">
            <ul className="flex flex-col gap-5 sm:gap-[22px]">
              {CONTACT_DETAILS.map((detail) => (
                <li key={detail.id} className="flex items-start gap-5">
                  <div className="flex size-[53px] shrink-0 items-center justify-center rounded-[18px] border border-primary bg-brand-tint">
                    <Image
                      src={detail.icon}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-xs font-extrabold tracking-[0.14em] text-muted-foreground uppercase">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-base font-medium leading-[1.6] text-foreground transition-colors hover:text-primary"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-base font-medium leading-[1.6] text-foreground">
                        {detail.value}
                      </p>
                    )}
                    {detail.secondaryValue ? (
                      <p className="text-base font-medium leading-[1.6] text-foreground">
                        {detail.secondaryValue}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-[16px] border-0 bg-card py-10 shadow-xs ring-0 sm:py-12">
          <CardHeader className="gap-3 px-6 sm:px-7">
            <CardTitle className="text-3xl leading-[1.25] font-extrabold text-foreground sm:text-[35px]">
              Request a Project Consultation
            </CardTitle>
            <CardDescription className="text-base leading-[1.7] text-muted-foreground">
              Tell us about your construction project and the services you need.
              Our team will review your request and contact you.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pt-2 sm:px-7">
            {submitted ? (
              <div className="flex flex-col items-start gap-5 rounded-[12px] border border-border bg-brand-tint/40 p-6">
                <div className="flex items-center gap-2.5 text-primary">
                  <CheckCircle2Icon className="size-6 shrink-0" />
                  <h3 className="text-xl font-semibold text-foreground">
                    Consultation Request Sent
                  </h3>
                </div>
                <p className="text-base leading-[1.6] text-muted-foreground">
                  Thank you{fullName.trim() ? `, ${fullName.trim()}` : ""}. Our
                  technical coordination team will contact you at{" "}
                  <span className="font-medium text-foreground">{email}</span>{" "}
                  or{" "}
                  <span className="font-medium text-foreground">{phone}</span>{" "}
                  to confirm your project scope in {location}.
                </p>
                <Button variant="outline-primary" onClick={handleReset}>
                  Send Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <FieldGroup>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel
                        htmlFor="contact-full-name"
                        className="text-base font-normal sm:text-lg"
                      >
                        Full Name
                      </FieldLabel>
                      <Input
                        id="contact-full-name"
                        placeholder="Jordan Alvarez"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-12 rounded-[10px] px-3 text-base"
                      />
                    </Field>

                    <Field>
                      <FieldLabel
                        htmlFor="contact-company"
                        className="text-base font-normal sm:text-lg"
                      >
                        Company Name
                      </FieldLabel>
                      <Input
                        id="contact-company"
                        placeholder="Summit Builders Group"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="h-12 rounded-[10px] px-3 text-base"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field data-invalid={Boolean(error && !email.trim())}>
                      <FieldLabel
                        htmlFor="contact-email"
                        className="text-base font-normal sm:text-lg"
                      >
                        <span>
                          Email Address{" "}
                          <span className="text-destructive">*</span>
                        </span>
                      </FieldLabel>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="jordan@summitbuilders.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(error && !email.trim())}
                        className="h-12 rounded-[10px] px-3 text-base"
                      />
                    </Field>

                    <Field data-invalid={Boolean(error && !phone.trim())}>
                      <FieldLabel
                        htmlFor="contact-phone"
                        className="text-base font-normal sm:text-lg"
                      >
                        <span>
                          Phone Number{" "}
                          <span className="text-destructive">*</span>
                        </span>
                      </FieldLabel>
                      <Input
                        id="contact-phone"
                        type="tel"
                        placeholder="(512) 555-0148"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-invalid={Boolean(error && !phone.trim())}
                        className="h-12 rounded-[10px] px-3 text-base"
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field data-invalid={Boolean(error && !projectType)}>
                      <FieldLabel className="text-base font-normal sm:text-lg">
                        <span>
                          Project Type{" "}
                          <span className="text-destructive">*</span>
                        </span>
                      </FieldLabel>
                      <Select
                        items={PROJECT_TYPES}
                        value={projectType}
                        onValueChange={(val) => setProjectType(val)}
                      >
                        <SelectTrigger
                          aria-invalid={Boolean(error && !projectType)}
                          className="h-12 w-full rounded-[10px] px-3 text-base data-[size=default]:h-12"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent alignItemWithTrigger={false}>
                          <SelectGroup>
                            {PROJECT_TYPES.map((item) => (
                              <SelectItem
                                key={item.value ?? "placeholder"}
                                value={item.value}
                              >
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field data-invalid={Boolean(error && !location.trim())}>
                      <FieldLabel
                        htmlFor="contact-location"
                        className="text-base font-normal sm:text-lg"
                      >
                        <span>
                          Project Location{" "}
                          <span className="text-destructive">*</span>
                        </span>
                      </FieldLabel>
                      <Input
                        id="contact-location"
                        placeholder="Austin, TX"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        aria-invalid={Boolean(error && !location.trim())}
                        className="h-12 rounded-[10px] px-3 text-base"
                      />
                    </Field>
                  </div>

                  <Field data-invalid={Boolean(error && !serviceId)}>
                    <FieldLabel className="text-base font-normal sm:text-lg">
                      <span>
                        Services Required{" "}
                        <span className="text-destructive">*</span>
                      </span>
                    </FieldLabel>
                    <Select
                      items={SERVICE_OPTIONS}
                      value={serviceId}
                      onValueChange={(val) => setServiceId(val)}
                    >
                      <SelectTrigger
                        aria-invalid={Boolean(error && !serviceId)}
                        className="h-12 w-full rounded-[10px] px-3 text-base data-[size=default]:h-12"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {SERVICE_OPTIONS.map((item) => (
                            <SelectItem
                              key={item.value ?? "placeholder"}
                              value={item.value}
                            >
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel
                      htmlFor="contact-description"
                      className="text-base font-normal sm:text-lg"
                    >
                      Project Description
                    </FieldLabel>
                    <Textarea
                      id="contact-description"
                      placeholder="Type here"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-[84px] rounded-[10px] p-3 text-base"
                    />
                  </Field>

                  {error ? <FieldError>{error}</FieldError> : null}
                </FieldGroup>

                <Button type="submit" size="xl" className="w-full text-base">
                  Submit Consultation Request
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
