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

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please tell us a little more (at least 10 characters)"),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, propertyType: "General inquiry" }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Message sent!", {
          description: "Thanks for reaching out — we'll reply within 24 hours.",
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
      <div className="grid gap-2">
        <Label htmlFor="cf-name">Full name</Label>
        <Input id="cf-name" placeholder="Jordan Smith" className="h-11" {...register("name")} aria-invalid={!!errors.name} />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cf-email">Email</Label>
        <Input id="cf-email" type="email" placeholder="you@email.com" className="h-11" {...register("email")} aria-invalid={!!errors.email} />
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cf-phone">
          Phone <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input id="cf-phone" type="tel" placeholder="+1 555 000 0000" className="h-11" {...register("phone")} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="cf-message">How can we help?</Label>
        <Textarea id="cf-message" rows={5} placeholder="Tell us about your property and goals…" {...register("message")} />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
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
          "Send Message"
        )}
      </Button>
    </form>
  );
}
