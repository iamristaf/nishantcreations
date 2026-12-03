import { notFound } from "next/navigation";
import { OfferingDetail } from "@/components/OfferingDetail";
import { PartnersSection } from "@/components/PartnersSection";
import { BookCatalogue } from "@/components/BookCatalogue";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

type PageProps = { params: Promise<{ slug: string }> };

async function getOffering(params: PageProps["params"]) {
  const { slug } = await params;
  const offering = (await getContent("offerings")).find((item) => item.path === `/explore/${slug}`);
  if (!offering) notFound();
  return offering;
}

export async function generateMetadata({ params }: PageProps) {
  const offering = await getOffering(params);
  return siteMetadata(offering.title, offering.description, offering.path);
}

export default async function ExploreOfferingPage({ params }: PageProps) {
  const offering = await getOffering(params);

  return (
    <OfferingDetail offering={offering}>
      {offering.slug === "publishing" && <>
        <BookCatalogue compact />
        <PartnersSection />
      </>}
    </OfferingDetail>
  );
}
