import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { teamGroups, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the cardiologists, surgeons, paediatricians, obstetricians, and specialists at Care Cardiothoracic & Multispecialty Hospital.",
};

export default function DoctorsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <Image src="/images/our-team.jpg" alt="Our medical team" fill sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/50" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <h1 className="text-4xl font-bold text-white">Our Doctors Are Available</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            With a team of leading cardiologists, surgeons, and specialists, we provide care
            tailored to you — whether it&rsquo;s the light of dawn or the quiet of midnight.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {teamGroups.map((group) => (
              <div key={group.title} className="rounded-2xl border border-slate-200 p-8">
                <h2 className="text-lg font-semibold text-slate-900">{group.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{group.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-slate-50 p-10 text-center">
            <h2 className="text-2xl font-bold text-slate-900">Doctors on call, 24/7</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Health concerns don&rsquo;t keep office hours, so our compassionate staff are
              available around the clock to make sure you get support whenever you need it most.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Book an Appointment
              </Link>
              <a
                href={site.phoneHref}
                className="rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
