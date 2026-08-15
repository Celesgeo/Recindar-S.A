import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { UnGoalsStrip } from "@/components/sections/UnGoalsSection";
import { Pillars } from "@/components/sections/Pillars";
import { TransformationStory } from "@/components/sections/TransformationStory";
import { SolutionsPreview } from "@/components/sections/SolutionsPreview";
import { ProductsPreview } from "@/components/sections/ProductsPreview";
import { TechnologyPreview } from "@/components/sections/TechnologyPreview";
import { CircularEconomy } from "@/components/sections/CircularEconomy";
import { WoodAlternative } from "@/components/sections/WoodAlternative";
import { UnGoalsSection } from "@/components/sections/UnGoalsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <UnGoalsStrip />
      <Pillars />
      <TransformationStory />
      <SolutionsPreview />
      <ProductsPreview />
      <TechnologyPreview />
      <CircularEconomy />
      <WoodAlternative />
      <UnGoalsSection tone="dark" />
      <FinalCTA />
    </>
  );
}
