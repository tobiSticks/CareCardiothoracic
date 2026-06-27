import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Terms &amp; Conditions</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 space-y-6 text-slate-700">
          <p>
            This website provides general information about {site.name} and its services. It is
            not a substitute for professional medical advice, diagnosis, or treatment — always
            consult a qualified physician for matters concerning your health.
          </p>
          <p>
            Appointment requests submitted through this site are not confirmed until our team
            contacts you directly. For urgent or emergency care, please call {site.phone} rather
            than relying on the contact form.
          </p>
          <p>
            Questions about these terms can be sent to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-brand">
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
