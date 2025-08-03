"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ArrowUpRight } from "lucide-react";

import { useBlogs } from "@/hooks/use-blogs";
import { Skeleton } from "./ui/skeleton";

export function formatMediumDate(d: Date | null): string {
  if (!d) return "";
  return d.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short", // e.g. “Aug”
    year: "numeric",
  });
}

function BlogPostSkeleton() {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader>
        <Skeleton className="rounded-lg object-cover aspect-[3/2]" />
        <CardTitle className="pt-4">
          <Skeleton className="h-6 w-3/4" />
        </CardTitle>
        <CardDescription>
          <Skeleton className="h-4 w-1/2" />
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-6 w-24" />
      </CardFooter>
    </Card>
  );
}

export default function BlogSection() {
  const { blogs, loading, error } = useBlogs();

  return (
    <section id="blog" className="py-20 sm:py-32">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            From My Blog
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80 md:text-xl">
            Sharing insights and tutorials on AI, development, and the future of
            technology.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loading || error
            ? Array.from({ length: 3 }).map((_, i) => (
                <BlogPostSkeleton key={i} />
              ))
            : blogs.map((post) => (
                <Card
                  key={post.title}
                  className="flex flex-col h-full overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
                >
                  <CardHeader>
                    <Image
                      src={post.image ?? "https://placehold.co/600x400"}
                      alt={post.title}
                      width={600}
                      height={400}
                      // data-ai-hint={post.thumbnailHint}
                      className="rounded-lg object-cover aspect-[3/2]"
                    />
                    <CardTitle className="pt-4 text-xl">{post.title}</CardTitle>
                    <CardDescription>
                      {formatMediumDate(post.date)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{post.body}</p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      asChild
                      variant="link"
                      className="p-0 h-auto text-accent"
                    >
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Read on Medium <ArrowUpRight className="ml-1 h-4 w-4" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline">
            <a
              href="https://medium.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read All Posts on Medium <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
