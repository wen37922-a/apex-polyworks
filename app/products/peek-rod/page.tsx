import type { Metadata } from "next";
import { ProductSEOPageTemplate } from "@/components/seo/ProductSEOPageTemplate";
import { getProductImages } from "@/lib/product-images";
import { createPeekRodSEOPageData } from "@/lib/seo-pages/peek-rod";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "PEEK Rod Supplier | Apex PolyWorks"
  },
  description:
    "Apex PolyWorks supplies PEEK rods. Send your grade, dimensions, quantity and delivery location for a quote based on availability and project requirements.",
  alternates: {
    canonical: `${siteConfig.url}/products/peek-rod`
  }
};

export const dynamic = "force-dynamic";

export default async function PeekRodPage() {
  const images = await getProductImages();
  const product = createPeekRodSEOPageData(images);

  return <ProductSEOPageTemplate product={product} />;
}
