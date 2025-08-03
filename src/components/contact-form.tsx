"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const actionUrl = "https://formsubmit.co/7855adc408a2ce39e012964d0fe5fcaa";

  return (
    <form
      action={actionUrl}
      method="POST"
      target="_blank"
      className="space-y-6"
    >
      <div>
        <Label htmlFor="name">Name</Label>
        <Input type="text" id="name" name="name" className="mt-2" required />
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" name="email" className="mt-2" required />
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          className="mt-2"
          required
        />
      </div>

      <Button type="submit" className="w-full">
        Send Message
      </Button>
    </form>
  );
}
