import { Briefcase, CalendarDays, Sparkles } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";

const AUDIENCES = [
  { Icon: Sparkles, title: "Brands", text: "Merchandise and identity pieces that keep your look consistent." },
  { Icon: CalendarDays, title: "Events", text: "Banners, flags and giveaways that help people find and remember you." },
  { Icon: Briefcase, title: "Businesses", text: "Stationery, signage and vehicle graphics for teams of any size." },
];

export default function Audiences() {
  return (
    <section aria-labelledby="audiences-title" className="reveal page-container py-14 sm:py-20">
      <SectionHeading id="audiences-title" eyebrow="Who it is for" title="Built to lead, not follow" />
      <ul className="grid gap-8 md:grid-cols-3">
        {AUDIENCES.map(({ Icon, title, text }) => (
          <li key={title} className="border-t-2 border-honey/60 pt-5">
            <Icon size={24} aria-hidden="true" className="text-brand" />
            <h3 className="mt-3 text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
