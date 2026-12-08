"use client";

import * as React from "react";
import { CheckCircle2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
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
import { SERVICES } from "./site-data";

const SERVICE_OPTIONS = [
  { label: "Select a service", value: null },
  ...SERVICES.map((service) => ({
    label: service.title,
    value: service.id,
  })),
];

interface ConsultationDialogProps {
  trigger: React.ReactElement;
  defaultServiceId?: string | null;
}

export function ConsultationDialog({
  trigger,
  defaultServiceId = null,
}: ConsultationDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [serviceId, setServiceId] = React.useState<string | null>(defaultServiceId);
  const [notes, setNotes] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) {
      setServiceId(defaultServiceId);
    } else {
      setError(null);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Enter your name and work email to schedule a consultation.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setNotes("");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-lg">
        {submitted ? (
          <div className="flex flex-col gap-5 py-2">
            <DialogHeader>
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle2Icon className="size-5 shrink-0" />
                <DialogTitle className="text-lg">
                  Consultation Requested
                </DialogTitle>
              </div>
              <DialogDescription>
                Thank you, {name}. Our digital construction specialists will
                follow up at {email} within one business day.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={handleReset}>Done</Button>
            </DialogFooter>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <DialogHeader>
              <DialogTitle className="text-lg">
                Request a Consultation
              </DialogTitle>
              <DialogDescription>
                Share your project scope and our team will recommend a 3D
                scanning and documentation plan.
              </DialogDescription>
            </DialogHeader>

            <FieldGroup>
              <Field data-invalid={Boolean(error && !name.trim())}>
                <FieldLabel htmlFor="consult-name">Full name</FieldLabel>
                <Input
                  id="consult-name"
                  placeholder="Jordan Ellis"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(error && !name.trim())}
                />
              </Field>

              <Field data-invalid={Boolean(error && !email.trim())}>
                <FieldLabel htmlFor="consult-email">Work email</FieldLabel>
                <Input
                  id="consult-email"
                  type="email"
                  placeholder="jordan@buildgroup.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(error && !email.trim())}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="consult-company">
                  Company or project name
                </FieldLabel>
                <Input
                  id="consult-company"
                  placeholder="Apex Commercial Partners"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel>Primary service</FieldLabel>
                <Select
                  items={SERVICE_OPTIONS}
                  value={serviceId}
                  onValueChange={(val) => setServiceId(val)}
                >
                  <SelectTrigger className="w-full">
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
                <FieldLabel htmlFor="consult-notes">Project details</FieldLabel>
                <Textarea
                  id="consult-notes"
                  placeholder="Site location, square footage, or capture schedule..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
                <FieldDescription>
                  Optional timeline or milestone details help us prepare an
                  accurate estimate.
                </FieldDescription>
              </Field>

              {error ? <FieldError>{error}</FieldError> : null}
            </FieldGroup>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Request Consultation</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
