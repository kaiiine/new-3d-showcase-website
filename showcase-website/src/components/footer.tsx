"use client"

export function Footer() {

    return(
        <footer className="py-12 px-4 border-t border-border/50 bg-background/50 backdrop-blur">
          <div className="max-w-6xl mx-auto text-center space-y-4">
            <p className="opacity-60">© 2025 EPF Projets. Tous droits réservés.</p>
            <div className="flex justify-center gap-6 text-sm opacity-60">
              <a href="#" className="hover:text-primary transition-colors">Mentions légales</a>
              <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-primary transition-colors">CGV</a>
            </div>
          </div>
        </footer>
    )
}