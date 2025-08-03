"use client";

import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact-form";
import { Button } from "./ui/button";
import { socialLinks } from "@/lib/data";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-32 bg-secondary/50 dark:bg-card"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 mx-auto max-w-7xl">
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
            style={{ left: "50%", top: "50%", width: "60rem", height: "40rem" }}
          />
        </div>
      </div>
      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl">
            Let's Build Something
          </h2>
          <p className="mt-4 text-lg leading-8 text-foreground/80">
            Have a project in mind or just want to connect? Drop me a line. I'm
            always open to discussing new ideas and opportunities.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-xl sm:mt-20">
          <ContactForm />
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Or connect with me on:
            </p>
            <div className="flex justify-center space-x-4">
              {socialLinks.map((link) => (
                <Button
                  key={link.name}
                  variant="ghost"
                  size="icon"
                  asChild
                  className="h-12 w-12"
                >
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <link.icon className="h-8 w-8" />
                    <span className="sr-only">{link.name}</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Container>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] transform-gpu overflow-hidden blur-3xl -z-10"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </section>
  );
}
