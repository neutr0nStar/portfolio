"use client";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-32 bg-secondary/50 dark:bg-card"
    >
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            My Technical Toolkit
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80 md:text-xl">
            A snapshot of the technologies I use to build modern AI-driven
            applications.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {Object.entries(skills).map(([category, { icon: Icon, items }]) => (
            <div
              key={category}
              className="rounded-lg border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <Icon className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-semibold">{category}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-sm font-medium"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
