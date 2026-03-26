import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Capabilities } from "@/components/sections/Capabilities";
import { CoreLoop } from "@/components/sections/CoreLoop";
import { CTA } from "@/components/sections/CTA";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Problem } from "@/components/sections/Problem";
import { TechStack } from "@/components/sections/TechStack";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-white antialiased">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,232,123,0.14),rgba(0,0,0,0))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:100%_44px] opacity-[0.08]" />
      </div>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Problem />
        <CoreLoop />
        <Capabilities />
        <DashboardPreview />
        <HowItWorks />
        <TechStack />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
