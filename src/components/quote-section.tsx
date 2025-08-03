import { Container } from "@/components/ui/container";
import { QuoteIcon } from "lucide-react";

export default function QuoteSection() {
  return (
    <section id="quote" className="py-20 sm:py-32 bg-secondary/50 dark:bg-card">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <QuoteIcon className="h-12 w-12 mx-auto mb-4 text-primary" />
          <blockquote className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            “AI will not replace you, but the person using AI will.”
          </blockquote>
          <p className="mt-6 text-lg leading-8 text-foreground/80">
            I am that person, and my work is dedicated to building the tools
            that help others leverage the power of AI.
          </p>
        </div>
      </Container>
    </section>
  );
}
