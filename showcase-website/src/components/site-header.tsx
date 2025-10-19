"use client";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between my-3
                      backdrop-blur supports-[backdrop-filter]:bg-stone-200/30 dark:supports-[backdrop-filter]:bg-stone-500/30 rounded-2xl">
        <Link href="#" className="font-semibold tracking-tight">EPF Projets</Link>

        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#services" className="opacity-80 hover:opacity-100">Services</a>
          <a href="#works" className="opacity-80 hover:opacity-100">Références</a>
          <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button asChild className="hidden md:inline-flex">
            <a href="#contact">Obtenir un devis</a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/70 backdrop-blur">
              <div className="mt-8 flex flex-col gap-4">
                <a href="#services">Services</a>
                <a href="#works">Références</a>
                <a href="#contact">Contact</a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
