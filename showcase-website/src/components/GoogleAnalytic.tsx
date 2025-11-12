"use client"
import { useState, useEffect } from "react"
import { GoogleAnalytics } from "@next/third-parties/google"

export function GoogleAnalytic() {
    const [analyticsEnabled, setAnalyticsEnabled] = useState(false)

    useEffect( () => {
        const checkCookie = () => {
            const cookie = localStorage.getItem("cookie-consent")
            if(cookie){
                try{
                    const pref = JSON.parse(cookie)
                    setAnalyticsEnabled(pref.analytics === true)
                }catch(e){
                    console.log("Errooor: "+e)
                }
            }
        }

        checkCookie()

        const handleChanged = (e: StorageEvent) => {
            if(e.key === "cookie-consent"){
                checkCookie()
            }
        }
        const handleCustomEvent = () => {
            checkCookie()
        }
        window.addEventListener("storage", handleChanged)
        window.addEventListener("cookie-updated", handleCustomEvent)
        return( () => {
            window.removeEventListener("storage", handleChanged)
            window.removeEventListener("cookie-updated", handleCustomEvent)
        })
    }, [])

    if(!analyticsEnabled){
        return null
    }

    return <GoogleAnalytics gaId="G-RQN27MW006" />


}