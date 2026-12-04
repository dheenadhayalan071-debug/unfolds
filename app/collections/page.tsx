import type { Metadata } from "next";
import CollectionsIndex from "@/components/CollectionsIndex";

export const metadata: Metadata = {
  title: "Collections — Character Club, Offbeat, Little Things, After Hours, Culture Studies",
  description:
    "Five original UNFOLDS collection worlds for printed tote bags. Explore what is stocked and what is still in the studio.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return <CollectionsIndex />;
}
