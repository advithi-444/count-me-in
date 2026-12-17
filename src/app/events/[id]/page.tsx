import type { Metadata } from "next";
import { Suspense } from "react";
import NotFound from "@/app/not-found";
import { AreaLink } from "@/components/AreaLink";
import { BackButton } from "@/components/BackButton";
import { Card } from "@/components/Card";
import { Detail, DetailList } from "@/components/Detail";
import { EventButtons } from "@/components/EventButtons";
import { Loading } from "@/components/Loading";
import { PlacePicture } from "@/components/PlacePicture";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowCity } from "@/components/ShowCity";
import {
  cities,
  eventText,
  eventTypes,
  messages,
} from "@/content/text";
import { getArea, getEvent, getEvents } from "@/data";
import { longDate } from "@/lib/dates";
import { notFoundInfo, pageInfo } from "@/lib/pageInfo";

// One page for every event in the data
export async function generateStaticParams() {
  return (await getEvents()).map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/events/[id]">): Promise<Metadata> {
  const event = await getEvent((await params).id);
  if (!event) return notFoundInfo();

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
    // The page opens at once, and the event's details follow a moment later
    <Suspense
      fallback={
        <>
          <BackButton fallback="/events" />
          <Loading />
        </>
      }
    >
      <EventDetails params={params} />
    </Suspense>
  );
}

async function EventDetails({
  params,
}: Pick<PageProps<"/events/[id]">, "params">) {
  const event = await getEvent((await params).id);
  // Not Next's own notFound(): inside a Suspense, it logs a hidden error when someone leaves
  if (!event) return <NotFound />;

  const area = await getArea(event.areaId);

  return (
    <>
      <BackButton fallback="/events" />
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
