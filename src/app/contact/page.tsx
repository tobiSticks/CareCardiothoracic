import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Care Cardiothoracic & Multispecialty Hospital — call, email, or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-950 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-4xl font-bold text-white">Contact Us</h1>
          <p className="mt-4 text-slate-300">
            We&rsquo;re here to help with appointments, questions, or anything else you need. Reach
            us by phone, email, or the form below.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Get in touch</h2>
            <p className="mt-3 text-slate-600">
              Our dedicated team is committed to providing compassionate care and prompt
              assistance to every patient and family we work with.
            </p>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-sm font-medium text-slate-500">Phone</dt>
                <dd className="mt-1">
                  <a href={site.phoneHref} className="text-lg font-semibold text-brand-dark">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="text-lg font-semibold text-brand-dark">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Emergency &amp; doctor-on-call</dt>
                <dd className="mt-1 text-lg font-semibold text-brand-dark">Available 24/7</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-semibold text-slate-900">Send us a message</h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill out the form and our team will get back to you shortly.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
