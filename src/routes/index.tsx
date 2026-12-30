import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/about/Contact";
import { EntryGate } from "@/components/about/EntryGate";
import { Flaws } from "@/components/about/Flaws";
import { Hero } from "@/components/about/Hero";
import { Projects } from "@/components/about/Projects";
import { SiteHeader } from "@/components/about/SiteHeader";
import { Skills } from "@/components/about/Skills";
import { TravelMap } from "@/components/about/TravelMap";

const TITLE = "Well... This Is Awkward.";
const DESCRIPTION =
  "Caitlin Akkerman's corner of the internet: skills, character flaws, a road trip map, and a few web apps.";

// Your live web address, with no slash at the end. Share previews need the full address.
const SITE_URL = "https://YOUR-SITE.vercel.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}/share-preview.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Well... This is Awkward. Caitlin Akkerman, with a mini road trip map.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/share-preview.png` },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Drifting colour clouds behind everything */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-blob absolute -left-32 top-10 h-96 w-96 rounded-full bg-neon/50 blur-3xl" />
        <div className="animate-blob absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-pastel-lilac/40 blur-3xl [animation-delay:-5s]" />
        <div className="animate-blob absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-acid/25 blur-3xl [animation-delay:-9s]" />
      </div>

      <EntryGate />
      <SiteHeader />
      <main>
        <Hero />
        <Skills />
        <Flaws />
        <TravelMap />
        <Projects />
        <Contact />
      </main>
      <footer className="py-10 text-center text-xs text-muted-foreground">
        © 2026 Caitlin Akkerman
      </footer>
    </div>
  );
}
