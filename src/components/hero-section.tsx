import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { ArrowDown, Send } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-[calc(100vh-4rem)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 transition-opacity duration-500 dark:opacity-30"
      >
        <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400 dark:from-blue-700 dark:to-purple-600 animate-[background-pan_15s_ease-in-out_infinite]" />
        <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300 dark:to-indigo-600 animate-[background-pan_20s_ease-in-out_infinite_reverse]" />
      </div>
      <Container className="h-full relative z-10">
        <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
          {/* <div
            className="animate-fade-in-up"
            style={{ animationDelay: "150ms" }}
          >
            <Avatar className="h-32 w-32 mb-6">
              <AvatarImage
                src="dp.png"
                alt="Display picture"
                data-ai-hint="man portrait"
              />
              <AvatarFallback>SB</AvatarFallback>
            </Avatar>
          </div> */}
          <h1
            className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-primary dark:text-foreground animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            Sneharsh Belsare
          </h1>
          <p
            className="mt-4 max-w-2xl text-lg text-foreground/80 md:text-xl animate-fade-in-up"
            style={{ animationDelay: "450ms" }}
          >
            I'm a developer specializing in building innovative and impactful
            AI-powered applications. Turning complex problems into elegant,
            intelligent solutions.
          </p>
          <div
            className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: "600ms" }}
          >
            <Button asChild size="lg">
              <a href="#contact">
                Get in touch <Send className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#projects">
                View My Work <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
