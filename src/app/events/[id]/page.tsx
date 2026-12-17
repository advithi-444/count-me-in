import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AreaLink } from "@/components/AreaLink";
import { BackButton } from "@/components/BackButton";
import { Loading } from "@/components/Loading";
import { Card } from "@/components/Card";
import { Detail, DetailList } from "@/components/Detail";
import { EventButtons } from "@/components/EventButtons";
import { PlacePicture } from "@/components/PlacePicture";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import {
  cities,
  eventText,
  eventTypes,
  headings,
  messages,
} from "@/content/text";
import { getArea, getEvent, getEvents } from "@/data";
import { longDate } from "@/lib/dates";
import { pageInfo } from "@/lib/pageInfo";

// One page for every event in the data
export async function generateStaticParams() {
  return (await getEvents()).map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/events/[id]">): Promise<Metadata> {
  const event = await getEvent((await params).id);
  if (!event) return pageInfo(headings.notFound.title);

  const area = await getArea(event.areaId);
  return pageInfo(
    event.name,
    eventText.preview(
      eventTypes[event.type],
      [area?.name, cities[event.city]].filter(Boolean).join(", "),
      longDate(event.date),
    ),
  );
}

// Not in the design. It copies the place pages until our teammate approves it.
export default function EventPage({ params }: PageProps<"/events/[id]">) {
  return (
    <>
      <BackButton fallback="/events" />
      {/* The page opens at once, and the event's details follow a moment later */}
      <Suspense fallback={<Loading />}>
        <EventDetails params={params} />
      </Suspense>
    </>
  );
}

async function EventDetails({
  params,
}: Pick<PageProps<"/events/[id]">, "params">) {
  const event = await getEvent((await params).id);
  if (!event) notFound();

  const area = await getArea(event.areaId);

  return (
    <>
      <ShowCity city={event.city} />
      <SectionHeading main title={event.name} />
      <div className="relative mt-6.5 tape -rotate-[0.8deg]">
        <Card className="px-2.5 pt-2.5 pb-stack">
          <PlacePicture place={{ name: event.name, category: event.type }} />
          <DetailList>
            <Detail name={eventText.details.date}>{longDate(event.date)}</Detail>
            <Detail name={eventText.details.time}>
              {event.time ?? messages.timeComing}
            </Detail>
            <Detail name={eventText.details.type}>
              {eventTypes[event.type]}
            </Detail>
            {area && (
              <Detail name={eventText.details.area}>
                <AreaLink area={area} />
              </Detail>
            )}
          </DetailList>
          {event.description && <p className="mt-stack">{event.description}</p>}
          <div className="mt-stack">
            <EventButtons event={event} areaName={area?.name ?? ""} />
          </div>
        </Card>
      </div>
    </>
  );
}
