"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Cookie, X, Settings, Shield, BarChart3, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CookiePreferences {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Toujours activé
    analytics: false,
    marketing: false,
  })

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setTimeout(() => setShowBanner(true), 1000)
    }
  }, [])

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    savePreferences(allAccepted)
  }

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
    }
    savePreferences(onlyNecessary)
  }

  const handleSavePreferences = () => {
    savePreferences(preferences)
  }

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem("cookie-consent", JSON.stringify(prefs))
    localStorage.setItem("cookie-consent-date", new Date().toISOString())
    setShowBanner(false)
    setShowSettings(false)
    
    // Ici vous pouvez initialiser vos services analytics/marketing selon les préférences
    if (prefs.analytics) {
      console.log("Analytics activé")
    }
    if (prefs.marketing) {
      console.log("Marketing activé")
    }
  }

  return (
    <AnimatePresence>
      {showBanner && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100] pointer-events-none"
          />

          {/* Cookie Banner */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-4 left-4 right-4 md:left-6 md:right-6 lg:left-auto lg:right-6 lg:max-w-xl z-[101]"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-card/95 to-card/90 backdrop-blur-2xl border border-border shadow-2xl">
              {/* Effet de brillance animé */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-50" />
              
              {/* Particules décoratives */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full blur-3xl" />

              <div className="relative p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                    className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4F83CC] via-[#E91E63] to-[#F6C90E] flex items-center justify-center flex-shrink-0"
                  >
                    <Cookie className="w-6 h-6 text-white" />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                      🍪 Cookies & Confidentialité
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      Nous utilisons des cookies pour améliorer votre expérience et analyser notre trafic. 
                      Vous pouvez personnaliser vos préférences à tout moment.
                    </p>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="flex-shrink-0 hover:bg-accent/10"
                    onClick={handleRejectAll}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Settings Panel */}
                <AnimatePresence>
                  {showSettings && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mb-6 space-y-4 overflow-hidden"
                    >
                      {/* Necessary Cookies */}
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-2xl bg-background/50 border border-border"
                      >
                        <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                          <Shield className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-foreground">Cookies nécessaires</h4>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-500">
                              Toujours actifs
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Essentiels au fonctionnement du site
                          </p>
                        </div>
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      </motion.div>

                      {/* Analytics Cookies */}
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                          preferences.analytics
                            ? "bg-primary/5 border-primary/30"
                            : "bg-background/50 border-border hover:bg-accent/5"
                        }`}
                        onClick={() =>
                          setPreferences({ ...preferences, analytics: !preferences.analytics })
                        }
                      >
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                          <BarChart3 className="w-5 h-5 text-blue-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground mb-1">Cookies analytiques</h4>
                          <p className="text-xs text-muted-foreground">
                            Nous aident à comprendre comment vous utilisez notre site
                          </p>
                        </div>
                        <div
                          className={`w-12 h-6 rounded-full transition-colors relative ${
                            preferences.analytics ? "bg-primary" : "bg-muted"
                          }`}
                        >
                          <motion.div
                            className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-lg"
                            animate={{ x: preferences.analytics ? 26 : 2 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </motion.div>

                      {/* Marketing Cookies */}
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                          preferences.marketing
                            ? "bg-primary/5 border-primary/30"
                            : "bg-background/50 border-border hover:bg-accent/5"
                        }`}
                        onClick={() =>
                          setPreferences({ ...preferences, marketing: !preferences.marketing })
                        }
                      >
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                          <Settings className="w-5 h-5 text-purple-500" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground mb-1">Cookies marketing</h4>
                          <p className="text-xs text-muted-foreground">
                            Utilisés pour personnaliser les publicités
                          </p>
                        </div>
                        <div
                          className={`w-12 h-6 rounded-full transition-colors relative ${
                            preferences.marketing ? "bg-primary" : "bg-muted"
                          }`}
                        >
                          <motion.div
                            className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-lg"
                            animate={{ x: preferences.marketing ? 26 : 2 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {!showSettings ? (
                    <>
                      <Button
                        onClick={() => setShowSettings(true)}
                        variant="outline"
                        className="flex-1 rounded-xl h-11 font-semibold border-border hover:bg-accent/10"
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Personnaliser
                      </Button>
                      <Button
                        onClick={handleAcceptAll}
                        className="flex-1 rounded-xl h-11 font-semibold bg-gradient-to-r from-[#4F83CC] via-[#E91E63] to-[#F6C90E] text-white hover:opacity-90 shadow-lg shadow-primary/20 transition-all hover:scale-105"
                      >
                        Tout accepter
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        onClick={handleRejectAll}
                        variant="outline"
                        className="flex-1 rounded-xl h-11 font-semibold border-border hover:bg-accent/10"
                      >
                        Tout refuser
                      </Button>
                      <Button
                        onClick={handleSavePreferences}
                        className="flex-1 rounded-xl h-11 font-semibold bg-gradient-to-r from-[#4F83CC] via-[#E91E63] to-[#F6C90E] text-white hover:opacity-90 shadow-lg shadow-primary/20 transition-all hover:scale-105"
                      >
                        Sauvegarder
                      </Button>
                    </>
                  )}
                </div>

                {/* Privacy Policy Link */}
                <p className="text-xs text-muted-foreground text-center mt-4">
                  En continuant, vous acceptez notre{" "}
                  <a href="/legal" className="text-primary hover:underline font-medium">
                    politique de confidentialité
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
