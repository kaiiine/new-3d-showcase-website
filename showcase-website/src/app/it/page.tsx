"use client"
import { Scene } from "@/components/Scene"
import { SiteHeader } from "@/components/site-header"


export default function IT() {


    return(
        <main className="overflow-y-auto scroll-smooth">
            <SiteHeader /> 
            <Scene />
            <section id="section-1" className="h-screen flex items-end justify-center relative">
                <div id="text-1" className="text-center mb-16 z-10">
                    <h1 className="text-8xl font-medium mb-5">
                        Notre expertise en IT
                    </h1>
                    <p className="text-4xl font-light text-gray-500">
                        Power re-imagined
                    </p>
                </div>
            </section>


            <section id="section-2" className="h-screen flex items-center justify-start relative">
                <div id="text-1" className=" mb-96 z-10">
                    <h1 className="text-8xl font-medium mb-5">
                        Meet the MacBook pro M4
                    </h1>
                    <p className="text-4xl font-light text-gray-500">
                        Power re-imagined
                    </p>
                </div>
            </section>


            <section id="section-3"className="h-screen flex items-end justify-center relative">
                <div id="text-1" className="text-center mb-65 z-10">
                    <h1 className="text-8xl font-medium mb-5">
                        Meet the MacBook pro M4
                    </h1>
                    <p className="text-4xl font-light text-gray-500">
                        Power re-imagined
                    </p>
                </div>
            </section>


            <section id="section-4">

            </section>
        </main>
    )
}