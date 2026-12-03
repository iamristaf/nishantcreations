import { notFound } from "next/navigation";
import { OfferingDetail } from "@/components/OfferingDetail";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

type ProductRoute = { params: Promise<{ slug: string }> };

async function getProduct(params: ProductRoute["params"]) {
  const { slug } = await params;
  const product = (await getContent("products")).find((item) => item.slug === slug);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: ProductRoute) {
  const product = await getProduct(params);
  return siteMetadata(product.title, product.description, product.path);
}

export default async function ProductPage({ params }: ProductRoute) {
  return <OfferingDetail offering={await getProduct(params)} />;
}
