import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-cardiology.jpg"
            alt="Doctor holding a heart model"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-300">
            {site.name}
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            Specialist heart and multispecialty care, close to home.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-slate-300">
            From cardiothoracic surgery to maternal care, our team pairs clinical expertise with a
            holistic, patient-first approach. Doctors are on call around the clock, because health
            concerns don&rsquo;t keep office hours.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-colors hover:bg-brand-dark"
            >
              Book an Appointment
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 text-center sm:px-6 md:grid-cols-4">
          {[
            ["24/7", "Doctors on call"],
            ["6+", "Specialist departments"],
            ["100%", "Multidisciplinary approach"],
            ["1", "Mission: accessible care"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="text-3xl font-bold text-brand-dark">{stat}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">Our Services</h2>
            <p className="mt-3 text-slate-600">
              Comprehensive, coordinated care across the departments that matter most to you and
              your family.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.summary}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand">
                    Learn more
                    <svg viewBox="0 0 20 20" fill="currentColor" className="ml-1 h-4 w-4">
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 9H3a1 1 0 110-2h9.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-2xl lg:h-[26rem]">
            <Image
              src="/images/our-team.jpg"
              alt="Care Cardiothoracic medical team"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              We offer quality healthcare, built around you
            </h2>
            <p className="mt-4 text-slate-600">
              Step into a warm, attentive environment where every member of staff is invested in
              your wellbeing. We treat the whole person, not just the condition — combining
              clinical treatment with wellness guidance and follow-up care, so progress doesn&rsquo;t
              stop at discharge.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Multidisciplinary teams across every department",
                "Preventive care, early detection, and long-term management",
                "Doctors on call, day or night",
              ].map((item) => (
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
            <Link
              href="/about"
              className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              More About Us
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-dark py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-white">Our doors are always open</h2>
          <p className="mt-4 text-blue-100">
            Whatever brings you to us, our team is ready — call, message, or book online and
            we&rsquo;ll take it from there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-blue-50"
            >
              Book Now
            </Link>
            <a
              href={site.phoneHref}
              className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
