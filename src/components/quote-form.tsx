"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  propertyType: z.string().min(1, "Please select a property type"),
  bedrooms: z.string().optional(),
  message: z.string().max(2000).optional(),
});

type FormData = z.infer<typeof schema>;

export function QuoteForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          bedrooms: data.bedrooms ? Number(data.bedrooms) : undefined,
        }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Quote request received!", {
          description: "The HostPro team will get back to you within 24 hours.",
        });
        reset();
      } else {
        toast.error(json.errors?.[0]?.message ?? "Something went wrong — please try again.");
      }
    } catch {
      toast.error("Network error — please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="qf-name">Full name</Label>
          <Input id="qf-name" placeholder="Jordan Smith" className="h-11" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="qf-email">Email</Label>
          <Input id="qf-email" type="email" placeholder="you@email.com" className="h-11" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="qf-phone">
            Phone <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input id="qf-phone" type="tel" placeholder="+1 555 000 0000" className="h-11" {...register("phone")} />
        </div>
        <div className="grid gap-2">
          <Label>Property type</Label>
          <Select onValueChange={(v) => setValue("propertyType", String(v ?? ""), { shouldValidate: true })}>
            <SelectTrigger className="h-11 w-full" aria-label="Property type">
              <SelectValue placeholder="Select property type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Single home">Single home</SelectItem>
              <SelectItem value="Apartment / condo">Apartment / condo</SelectItem>
              <SelectItem value="Townhouse">Townhouse</SelectItem>
              <SelectItem value="Villa / estate">Villa / estate</SelectItem>
              <SelectItem value="Multi-unit portfolio">Multi-unit portfolio</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          {errors.propertyType && <p className="text-xs text-destructive">{errors.propertyType.message}</p>}
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="qf-bedrooms">
          Number of bedrooms <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input id="qf-bedrooms" type="number" min={0} max={100} placeholder="3" className="h-11" {...register("bedrooms")} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="qf-message">
          Tell us about your property <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="qf-message"
          rows={4}
          placeholder="Location, current occupancy, platforms you use, goals…"
          {...register("message")}
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="h-12 rounded-full bg-gradient-to-r from-primary to-[#1a6f85] text-base font-semibold shadow-lg hover:opacity-90"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Request My Free Quote"
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Free 30-minute strategy call · No obligation · Response within 24 hours
      </p>
    </form>
  );
}
