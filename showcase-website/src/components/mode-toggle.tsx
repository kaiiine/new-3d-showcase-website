"use client";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export function ModeToggle() {
    const {theme, setTheme } = useTheme();
    return(
        <Button
        variant="outline"
        size="icon"
        aria-label="Basculer le thème"
        onClick={ () => theme=="dark" ? setTheme("light") : setTheme("dark") }
        >
            <Sun className="h-[1.1rem] w-[1.1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.1rem] w-[1.1rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
    )
}