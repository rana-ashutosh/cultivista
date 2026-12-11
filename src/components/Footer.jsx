import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Mail, MapPin, Phone } from "lucide-react";
import footerData from "@/data/footer.json";
import navItems from "@/data/navbar.json";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-wider text-white"
            >
              <Image
                src="/Cultvista-logo.svg"
                alt="Cultivista logo"
                width={54}
                height={41}
                className="h-9 w-auto"
              />
              <span>CULTIVISTA</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              {footerData.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Navigation
            </h2>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Office Details */}
          <div className="lg:col-span-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Corporate Office
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-neutral-300">
              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                />
                <span>{footerData.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                />
                <a
                  href={`tel:${footerData.phone}`}
                  className="transition-colors hover:text-primary"
                >
                  {footerData.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                />
                <a
                  href={`mailto:${footerData.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {footerData.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                />
                <span>Office Timing: {footerData.officeHours}</span>
              </li>
              <li className="flex items-center gap-3">
                <Calendar
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary"
                />
                <span>Working Days: {footerData.officeDays}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p>&copy; 2026 Cultivista. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <span className="font-medium text-neutral-300">
              {footerData.createdBy}
            </span>
          </p>
          <p>Real Estate Developers · Chandigarh, Punjab &amp; Haryana</p>
        </div>
      </div>
    </footer>
  );
}
