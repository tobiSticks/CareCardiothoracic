import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, site } from "@/lib/content";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <Image src={service.image} alt={service.title} fill sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/50" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <Link href="/services" className="text-sm font-medium text-blue-300 hover:text-blue-200">
            ← Back to all services
          </Link>
          <h1 className="mt-4 text-4xl font-bold text-white">{service.title}</h1>
          <p className="mt-4 max-w-2xl text-slate-300">{service.summary}</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg leading-7 text-slate-700">{service.description}</p>

            <h2 className="mt-10 text-xl font-semibold text-slate-900">What this department covers</h2>
            <ul className="mt-5 space-y-3">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand">
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 010 1.415l-7.5 7.5a1 1 0 01-1.415 0l-3.5-3.5a1 1 0 111.415-1.414l2.793 2.792 6.792-6.793a1 1 0 011.415 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl bg-slate-50 p-8">
            <h3 className="text-lg font-semibold text-slate-900">Ready to talk to someone?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Reach out and our team will help you find the right next step.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Book an Appointment
              </Link>
              <a
                href={site.phoneHref}
                className="rounded-full border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:bg-white"
              >
                Call {site.phone}
              </a>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl font-semibold text-slate-900">Other departments</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand hover:text-brand"
                >
                  {s.title}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
