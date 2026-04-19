import Navbar from "@/components/shadcn-studio/blocks/navbar-component-01/navbar-component-01";
import HeroSection from "@/components/shadcn-studio/blocks/hero-section-01/hero-section-01";
import ProductList from "@/components/shadcn-studio/blocks/product-list-01/product-list-01";
import TestimonialsComponent from "@/components/shadcn-studio/blocks/testimonials-component-01/testimonials-component-01";

import Storia from "@/components/sections/storia";
import Mercati from "@/components/sections/mercati";
import Mappa from "@/components/sections/mappa";
import SiteFooter from "@/components/sections/site-footer";

import {
  navigationItems,
  products,
  testimonials,
} from "@/lib/sassalbini-data";

export default function Home() {
  return (
    <>
      <Navbar navigationData={navigationItems} />
      <main className="relative flex flex-1 flex-col">
        <HeroSection />
        <Storia />
        <ProductList products={products} />
        <Mercati />
        <Mappa />
        <TestimonialsComponent testimonials={testimonials} />
      </main>
      <SiteFooter />
    </>
  );
}
