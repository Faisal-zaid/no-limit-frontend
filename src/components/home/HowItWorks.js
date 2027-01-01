import SectionHeading from "@/components/home/SectionHeading";

const STEPS = [
  { title: "Pick a product", text: "Browse the collections and choose what you want branded." },
  { title: "Make it yours", text: "Choose your options and add your own details or artwork." },
  { title: "Pay with M-Pesa", text: "Check out from your cart and approve the prompt on your phone." },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-sand">
      <div className="reveal page-container py-14 sm:py-20">
        <SectionHeading id="how-title" eyebrow="How it works" title="Ordering in three steps" />
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className="card p-6">
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand-soft font-bold text-brand">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
