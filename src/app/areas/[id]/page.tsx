import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { buttonStyle } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { app, buttons } from "@/content/text";
import { getArea, getAreas } from "@/data";

// One page for every area in the data
export async function generateStaticParams() {
  return (await getAreas()).map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/areas/[id]">): Promise<Metadata> {
  const area = await getArea((await params).id);
  return { title: area ? `${area.name} | ${app.name}` : app.name };
}

// Temporary page, so "See what's here" has somewhere to go. Task 3.5 builds it properly.
export default function AreaPage({ params }: PageProps<"/areas/[id]">) {
  return (
    <>
      <Link href="/" className={`${buttonStyle({ size: "small" })} mb-stack`}>
        ← {buttons.backToMap}
      </Link>
      {/* The page opens at once, and the area's details follow a moment later */}
      <Suspense>
        <AreaDetails params={params} />
      </Suspense>
    </>
  );
}

async function AreaDetails({
  params,
}: Pick<PageProps<"/areas/[id]">, "params">) {
  const area = await getArea((await params).id);
  if (!area) notFound();

  return (
    <>
      <SectionHeading main title={area.name} />
      <p className="font-hand text-hand">{area.vibe}</p>
    </>
  );
}
