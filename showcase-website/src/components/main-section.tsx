"use client"
import FlipCalendarTitle from "@/components/FlipCalendar";
import { Button } from "@/components/ui/button";
import HeroVideo from "@/components/HeroVideo";

export default function MainSection() {


    return(
        <HeroVideo>
            <div className="text-left space-y-6 max-w-3xl justify-start">
            <FlipCalendarTitle
                text="EPF Projets"
                className="text-6xl md:text-8xl font-bold tracking-tight text-white/90"
                delay={0.2}
                stagger={0.07}
            />
            <p className="text-2xl md:text-3xl opacity-80 max-w-2xl animate-fade-in-up animation-delay-200 text-white/80">
                Et si vos idées prenaient enfin vie ? <br /> Avec EPF Projets, donnez forme à vos ambitions grâce à une équipe d’ingénieurs passionnés qui concrétisent vos projets.
            </p>
            <div className="flex items-center justify-start gap-4 flex-wrap pt-4 animate-fade-in-up animation-delay-400">
                <Button size="lg" asChild className="btn-liquid">
                <a href="#services">Découvrir</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                <a href="#contact">Contact</a>
                </Button>
            </div>
            </div>
        </HeroVideo>
    )
}