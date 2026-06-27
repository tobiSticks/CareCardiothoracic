import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/images/logo.png" alt={site.name} width={36} height={36} className="h-9 w-9" />
            <span className="text-sm font-semibold text-white">{site.name}</span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Specialist cardiothoracic and multispecialty care, built around our patients and their
            families.
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            <a href={site.facebook} className="hover:text-white">Facebook</a>
            <a href={site.twitter} className="hover:text-white">Twitter</a>
            <a href={site.youtube} className="hover:text-white">YouTube</a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/doctors" className="hover:text-white">Our Team</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Departments</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={site.phoneHref} className="hover:text-white">{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
            <li className="text-slate-400">Doctors on call, available 24/7</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-6 text-xs text-slate-500 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
