import { ArrowUpRight, Calendar, Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import footerData from "@/data/footer.json";

export const metadata = {
  title: "Contact Us | Cultivista Real Estate Developers",
  description:
    "Reach Cultivista's corporate office in New Chandigarh for real estate development partnerships, joint ventures, and project inquiries.",
};

export default function ContactPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    footerData.address
  )}`;

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-neutral-950 pb-20 pt-32 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            CONTACT US
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Connect With Our Development Team
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Whether you are exploring land partnerships, joint ventures,
            upcoming developments, or corporate inquiries across Chandigarh,
            Punjab, and Haryana, we are ready to assist.
          </p>
        </div>
      </section>

      {/* Office Details + Form */}
      <section className="bg-stone-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Corporate Office Card */}
            <aside className="rounded-3xl bg-neutral-950 p-8 text-white shadow-xl sm:p-10 lg:col-span-5">
              <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Corporate Office
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white">
                Visit or Reach Out Directly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Our leadership and operations team welcomes scheduled meetings
                at our New Chandigarh office.
              </p>

              <ul className="mt-8 space-y-5 border-t border-white/10 pt-8 text-sm text-neutral-200">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Address
                    </p>
                    <p className="mt-1 leading-relaxed">{footerData.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Phone aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Contact No.
                    </p>
                    <a
                      href={`tel:${footerData.phone}`}
                      className="mt-1 inline-block font-medium transition-colors hover:text-primary"
                    >
                      {footerData.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Email ID
                    </p>
                    <a
                      href={`mailto:${footerData.email}`}
                      className="mt-1 inline-block font-medium transition-colors hover:text-primary"
                    >
                      {footerData.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Clock aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Office Timing
                    </p>
                    <p className="mt-1">{footerData.officeHours}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Calendar aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Working Days
                    </p>
                    <p className="mt-1">{footerData.officeDays}</p>
                  </div>
                </li>
              </ul>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-primary/50 hover:bg-white/10"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-primary" />
              </a>
            </aside>

            {/* Right Column: Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm
                email={footerData.email}
                phone={footerData.phone}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
