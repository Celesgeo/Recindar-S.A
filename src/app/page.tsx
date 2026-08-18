import { Hero } from "@/components/sections/Hero";
import { Pillars } from "@/components/sections/Pillars";
import { TransformationStory } from "@/components/sections/TransformationStory";
import { SolutionsPreview } from "@/components/sections/SolutionsPreview";
import { ProductsPreview } from "@/components/sections/ProductsPreview";
import { TechnologyPreview } from "@/components/sections/TechnologyPreview";
import { CircularEconomy } from "@/components/sections/CircularEconomy";
import { UnGoalsSection } from "@/components/sections/UnGoalsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <TransformationStory />
      <SolutionsPreview />
      <ProductsPreview />
      <TechnologyPreview />
      <CircularEconomy />
      <UnGoalsSection tone="light" showCta={false} />
      <FinalCTA />
    </>
  );
}
