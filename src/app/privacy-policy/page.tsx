import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: {new Date().getFullYear()}</p>

        <div className="mt-8 space-y-6 text-slate-700">
          <p>
            {site.name} collects only the information needed to respond to enquiries and provide
            care, such as the details you submit through our contact form (name, email or phone
            number, and message).
          </p>
          <p>
            We do not sell or share your personal information with third parties for marketing
            purposes. Information submitted through this website is used solely to respond to your
            enquiry or appointment request.
          </p>
          <p>
            If you have questions about how your information is handled, contact us at{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-brand">
              {site.email}
            </a>{" "}
            or call {site.phone}.
          </p>
        </div>
      </div>
    </section>
  );
}
