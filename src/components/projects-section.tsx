import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ArrowUpRight, Link } from "lucide-react";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-32">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            AI Project Showcase
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80 md:text-xl">
            Here are a few examples of how I'm putting that belief into
            practice.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="flex flex-col h-full overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
            >
              <CardHeader>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  data-ai-hint={project.imageHint}
                  className="rounded-lg object-cover aspect-[3/2]"
                />
                <CardTitle className="pt-4">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant="secondary">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Link className="mr-2 h-4 w-4" /> Link
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline">
            <a
              href="https://github.com/neutr0nStar"
              target="_blank"
              rel="noopener noreferrer"
            >
              View All Projects on GitHub{" "}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
