"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Code, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { navLinks } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 animate-fade-in-up",
        "border-b border-border/40 bg-background/80 backdrop-blur-lg"
        // scrolled
        //   ? "border-b border-border/40 bg-background/80 backdrop-blur-lg"
        //   : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 text-xl font-bold">
            <Code className="h-6 w-6 text-primary" />
            <span>Sneharsh Belsare</span>
          </a>
          <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Button key={link.href} variant="link" asChild>
                  <a
                    href={link.href}
                    className="text-foreground/80 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </Button>
              ))}
            </nav>
            <ThemeToggle />
            <div className="md:hidden">
              <Button onClick={toggleMenu} variant="ghost" size="icon">
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b pb-4">
          <nav className="flex flex-col items-center space-y-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                asChild
                className="w-full"
              >
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </a>
              </Button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
