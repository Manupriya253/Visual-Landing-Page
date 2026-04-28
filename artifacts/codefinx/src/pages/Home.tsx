import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { About } from "@/components/landing/About";
import { Services } from "@/components/landing/Services";
import { TechStack } from "@/components/landing/TechStack";
import { Portfolio } from "@/components/landing/Portfolio";
import { Team } from "@/components/landing/Team";
import { TeamMembers } from "@/components/landing/TeamMembers";
import { Newsletter } from "@/components/landing/Newsletter";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col w-full selection:bg-primary/30">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <About />
        <Services />
        <TechStack />
        <Portfolio />
        <Team />
        <TeamMembers />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
