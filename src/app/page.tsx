import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import ContentGuide from "@/components/home/ContentGuide";
import BrandProof from "@/components/home/BrandProof";
import BrandStory from "@/components/home/BrandStory";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <FeaturedProducts />
      <ContentGuide />
      <BrandProof />
      <BrandStory />
      <Newsletter />
    </>
  );
}
