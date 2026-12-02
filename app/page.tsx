import { SiteProvider } from "@/components/Site";
import Header from "@/components/Header";
import Orbit from "@/components/Orbit";
import Results, { Marquee } from "@/components/Results";
import { AlexCompare, TrailerWipe } from "@/components/Compare";
import { FieldNotes, Kit, Showreel, WhatICut } from "@/components/Story";
import Under from "@/components/Under";
import { Feed, Grade, Work } from "@/components/Work";
import { About, Contact, Footer, Process } from "@/components/Closing";
import { Lightbox, ProjectPanel, Reveal } from "@/components/Overlays";

/* One page, top to bottom. Each section is its own component in /components;
   all the content (projects, posts, view counts, texts in EN/PT) lives in /lib. */
export default function Page() {
  return (
    <SiteProvider>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={4} /><feDisplacementMap in="SourceGraphic" scale={8} /></filter>
        <filter id="boil">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={1}>
            <animate attributeName="seed" values="1;4;7;2;9" dur="0.6s" calcMode="discrete" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale={3.2} />
        </filter>
      </svg>
      <Header />
      <main>
        <Orbit />
        <Marquee />
        <Results />
        <TrailerWipe />
        <AlexCompare />
        <FieldNotes />
        <Showreel />
        <Under />
        <Kit />
        <WhatICut />
        <Grade />
        <Work />
        <Feed />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
      <ProjectPanel />
      <Lightbox />
      <Reveal />
    </SiteProvider>
  );
}
