import { whatsappUrl } from "@/lib/contact";

export default function QuoteBanner() {
  return (
    <div className="card flex flex-col items-start gap-4 bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <h2 className="text-xl font-bold text-ink">Need something custom?</h2>
        <p className="mt-1 text-muted">Tell us what you have in mind for a free consultation.</p>
      </div>
      <a
        href={whatsappUrl("Hello No Limit Brands! I would like to consult on your branding services.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full sm:w-auto"
      >
        Chat with us on WhatsApp
      </a>
    </div>
  );
}
