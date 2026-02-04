"use client"

import Link from "next/link"

export function Footer() {

    return(
        <footer className="py-12 px-4 border-t border-border/50 bg-background/50 backdrop-blur">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <p className="opacity-60">© 2025 EPF Projets. Tous droits réservés.</p>
            <div className="flex justify-center gap-6 text-base opacity-60">
              <Link href="/legal" className="hover:text-primary transition-colors hover:opacity-100">
                Mentions légales
              </Link>
              <a href="#" className="hover:text-primary transition-colors hover:opacity-100 hidden">Confidentialité</a>
              <a href="#" className="hover:text-primary transition-colors hover:opacity-100 hidden">CGV</a>
            </div>
          </div>
        </footer>
    )
}