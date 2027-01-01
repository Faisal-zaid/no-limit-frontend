import { whatsappUrl } from "@/lib/contact";

export default function HomeCta() {
  return (
    <section aria-labelledby="cta-title" className="reveal page-container pb-14 sm:pb-20">
      <div className="rounded-3xl bg-brand-deep bg-[radial-gradient(30rem_18rem_at_90%_0%,rgb(233_168_32/0.35),transparent_70%)] px-6 py-12 text-center sm:px-12 sm:py-16">
        <h2 id="cta-title" className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
          Have something custom in mind?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-white/80">
          Tell us about it and get a free consultation.
        </p>
        <a
          href={whatsappUrl("Hello No Limit Brands! I would like to consult on your branding services.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-7 w-full rounded-full bg-cream px-7 text-brand-deep hover:bg-white sm:w-auto"
        >
          Chat with us on WhatsApp
        </a>
      </div>
    </section>
  );
}
