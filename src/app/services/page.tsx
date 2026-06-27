import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { additionalServices, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore the specialist departments at Care Cardiothoracic & Multispecialty Hospital, from cardiothoracic surgery to maternal care and ENT.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-4xl font-bold text-white">Our Services</h1>
          <p className="mt-4 text-slate-300">
            A quick guide to every department we offer, and how each one looks after you.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-semibold text-slate-900">{service.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.summary}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {additionalServices.map((extra) => (
              <div key={extra.title} className="rounded-2xl bg-slate-50 p-8">
                <h3 className="text-lg font-semibold text-slate-900">{extra.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{extra.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
