import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Builds } from "@/components/home/Builds";
import { Cta } from "@/components/home/Cta";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();
  return (
    <Layout bare>
      <Hero />
      <Journey />
      <Builds />
      <Cta />
    </Layout>
  );
};

export default Index;
