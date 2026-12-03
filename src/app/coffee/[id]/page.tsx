import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COFFEE_BY_ID, COFFEES, isCoffeeId } from "@/data/coffees";
import { Gallery } from "@/components/modules/Coffee/Gallery";
import { BuyBox } from "@/components/modules/Coffee/BuyBox";
import { OriginBand } from "@/components/modules/Coffee/OriginBand";
import { BrewGuide } from "@/components/modules/Coffee/BrewGuide";
import { CoffeeReviews } from "@/components/modules/Coffee/CoffeeReviews";
import { MoreCoffees } from "@/components/modules/Coffee/MoreCoffees";

export function generateStaticParams() {
  return COFFEES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/coffee/[id]">): Promise<Metadata> {
  const { id } = await params;
  if (!isCoffeeId(id)) return {};
  const c = COFFEE_BY_ID[id];
  return { title: `${c.name}, ${c.origin}`, description: c.desc, openGraph: { images: [c.img.studio] } };
}

export default async function CoffeePage({ params }: PageProps<"/coffee/[id]">) {
  const { id } = await params;
  if (!isCoffeeId(id)) notFound();
  const p = COFFEE_BY_ID[id];

  return (
    <div className="y yp">
      <div className="pp">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/#range">Coffee</Link>
            <span>/</span>
            <span aria-current="page">{p.name}</span>
          </nav>
          <div className="pp-grid">
            <Gallery key={p.id} coffee={p} />
            <BuyBox key={p.id} coffee={p} />
          </div>
        </div>
      </div>
      <OriginBand coffee={p} />
      <BrewGuide />
      <CoffeeReviews coffee={p} />
      <MoreCoffees coffee={p} />
    </div>
  );
}
