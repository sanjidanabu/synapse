import Categories from "@/components/Categories";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Newsletter from "@/components/Newsletter";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import ExplorePage from "./items/page";



export default function Home() {
  return (
    <div>
      <Hero/>
      <ExplorePage/>
      <Stats/>
      <Features/>
      <Categories/>
      <HowItWorks/>
      <Testimonials/>
      <Newsletter/>
      <FAQ/>
    </div>
  );
}
