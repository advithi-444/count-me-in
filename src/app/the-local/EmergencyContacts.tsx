import { Card } from "@/components/Card";
import { SectionHeading } from "@/components/SectionHeading";
import { emergencyText, headings } from "@/content/text";
import type { EmergencyContact } from "@/data";
import { MyContacts } from "./MyContacts";

// The helplines, then the contacts someone adds on their own phone
export function EmergencyContacts({
  helplines,
}: {
  helplines: EmergencyContact[];
}) {
  return (
    <section className="mb-section">
      <SectionHeading
        title={headings.emergency.title}
        subtitle={headings.emergency.subtitle}
      />
      <Card className="border-t-10 border-rust">
        <h3 className="mb-2.5 font-poster text-heading tracking-poster uppercase">
          {emergencyText.helplines}
        </h3>
        <ul className="grid grid-cols-2 zoomed:grid-cols-1 gap-row">
          {helplines.map(({ number, name }) => (
            <li key={number} className="flex min-w-0">
              <a
                href={`tel:${number}`}
                className="flex min-h-15.5 w-full flex-col items-center justify-center rounded-button border-2 border-ink bg-card px-2 py-1.5 text-center text-button leading-[1.05] tracking-button uppercase shadow-raised active:shadow-pressed motion-safe:active:translate-0.75"
              >
                <b className="font-poster text-helpline font-normal tracking-poster text-rust">
                  <span className="sr-only">{emergencyText.call} </span>
                  {number}
                </b>{" "}
                <span className="text-toast leading-[1.05] font-semibold">
                  {name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Card>
      <MyContacts />
    </section>
  );
}
