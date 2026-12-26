import { About } from "@/components/sections/About";
import { Ceo } from "@/components/sections/Ceo";
import { Contact } from "@/components/sections/Contact";
import { Statement } from "@/components/sections/Statement";
import { Hero } from "@/components/sections/Hero";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { PlanCards } from "@/components/sections/PlanCards";
import { Publications } from "@/components/sections/Publications";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <PlanCards />
      <Services />
      <HowWeWork />
      <Ceo />
      <Publications />
      <About />
      <Contact />
    </>
  );
}
