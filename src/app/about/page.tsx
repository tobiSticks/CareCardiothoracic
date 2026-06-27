import Image from "next/image";
import type { Metadata } from "next";
import { values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Care Cardiothoracic & Multispecialty Hospital — our mission, vision, values, and approach to multidisciplinary care.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-4xl font-bold text-white">About Us</h1>
          <p className="mt-4 text-slate-300">
            Built on a simple idea — that excellent, multidisciplinary care should be accessible
            close to home.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Why we exist</h2>
            <p className="mt-4 text-slate-600">
              Care Cardiothoracic and Multispecialty Hospital was founded to close a real gap: across
              much of Sub-Saharan Africa, high-quality secondary and tertiary healthcare is still
              hard to reach, in part because skilled specialists are in short supply.
            </p>
            <p className="mt-4 text-slate-600">
              We built our hospital around a collaborative, multidisciplinary model of care — one
              that keeps patients close to home rather than sending them abroad for treatment they
              can receive here. Our relationship with patients doesn&rsquo;t end at discharge: we
              invest in preventive care, early detection, and the long-term management of chronic
              conditions.
            </p>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl lg:h-96">
            <Image
              src="/images/diagnostics.jpg"
              alt="Doctor reviewing a diagnostic scan"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-brand-dark">Our Vision</h3>
              <p className="mt-3 text-slate-600">
                To provide evidence-based, world-class, and affordable specialist healthcare
                services.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-brand-dark">Our Mission</h3>
              <p className="mt-3 text-slate-600">
                To deliver accessible, sustainable multispecialty medical and surgical care with an
                excellent, holistic approach driven by innovation and best practice.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-dark">Our Values</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-brand-dark"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
