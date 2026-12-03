import { OfferingDetail } from "@/components/OfferingDetail";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

async function getGame() {
  const game = (await getContent("offerings")).find(({ path }) => path === "/cozy-colony");
  if (!game) notFound();
  return game;
}

export async function generateMetadata() {
  const game = await getGame();
  return siteMetadata(game.title, game.description, game.path);
}

export default async function CozyColonyPage() {
  const game = await getGame();
  return (
    <OfferingDetail offering={game}>
      <p className="studio-metadata">Version 1.0.0 · Made by IAMRISTAF · Published by Nishant Creations</p>
    </OfferingDetail>
  );
}
