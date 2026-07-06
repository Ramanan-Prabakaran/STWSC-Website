"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, AlertCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number is required"),
  vehicleModel: z.string().min(2, "Vehicle model is required"),
  serviceType: z.string().min(2, "Service type is required"),
  message: z.string().optional(),
});

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setSubmitError(false);
    try {
      const res = await fetch("https://formspree.io/f/xrewkjlb", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          vehicle_model: data.vehicleModel,
          service_required: data.serviceType,
          additional_notes: data.message || "None",
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        reset();
      } else {
        setSubmitError(true);
      }
    } catch {
      setSubmitError(true);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
        <CheckCircle className="w-16 h-16 text-green-500" />
        <h3 className="text-2xl font-bold text-slate-900">Booking Request Sent!</h3>
        <p className="text-slate-600 max-w-sm">
          We have received your service request and will call you back to confirm your appointment shortly.
        </p>
        <Button variant="outline" className="mt-4" onClick={() => setSubmitted(false)}>
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">Something went wrong. Please try again or call us directly.</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" placeholder="John Doe" {...register("name")} />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" type="tel" placeholder="+91" {...register("phone")} />
          {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="vehicleModel">Vehicle Model *</Label>
          <Input id="vehicleModel" placeholder="e.g. Honda Activa 6G" {...register("vehicleModel")} />
          {errors.vehicleModel && <p className="text-sm text-red-500">{errors.vehicleModel.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="serviceType">Service Required *</Label>
          <Input id="serviceType" placeholder="e.g. General Service" {...register("serviceType")} />
          {errors.serviceType && <p className="text-sm text-red-500">{errors.serviceType.message}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Additional Notes (Optional)</Label>
        <Textarea id="message" placeholder="Describe any specific issues..." className="min-h-[120px]" {...register("message")} />
      </div>
      <Button type="submit" size="lg" className="w-full text-base" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Book Service Appointment"}
      </Button>
    </form>
  );
}
