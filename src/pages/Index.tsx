import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Builds } from "@/components/home/Builds";
import { LabNotes } from "@/components/home/LabNotes";
import { Trajectory } from "@/components/home/Trajectory";
import { Proof } from "@/components/home/Proof";
import { Beyond } from "@/components/home/Beyond";
import { Cta } from "@/components/home/Cta";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();
  return (
    <Layout bare>
      <Hero />
      <Journey />
      <Builds />
      <LabNotes />
      <Trajectory />
      <Proof />
      <Beyond />
      <Cta />
    </Layout>
  );
};

export default Index;
