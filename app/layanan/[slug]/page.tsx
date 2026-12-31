import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import { getServiceBySlug, services } from "../../services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Layanan | Sehat Tanpa Debat" };
  }

  return {
    title: `${service.title} | Sehat Tanpa Debat`,
    description: service.description,
  };
}

function BrandMark() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#f0d1cd] bg-white text-[#850018]">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
      >
        <path d="M6 8h12l-1.2 9.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z" />
        <path d="M8 8c.4-2.7 1.7-4 4-4s3.6 1.3 4 4M9 11h6M10 14h4" />
      </svg>
    </span>
  );
}

async function ServicePageContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Assalamu'alaikum, saya ingin bertanya tentang layanan ${service.title}.`,
  );

  return (
    <main className="flex min-h-screen flex-col bg-[#fffaf8] text-[#382522]">
      <header className="border-b border-[#f0d7d3] bg-[#fffaf8]">
        <div className="mx-auto flex min-h-16 max-w-[1200px] items-center justify-between gap-4 px-5 py-3 md:min-h-20 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <BrandMark />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-[12px] font-bold text-[#382522]">
                Sehat Tanpa Debat
              </span>
              <span className="text-[7px] text-[#76635e]">
                Bekam Metode TIKSAR &amp; Totok Punggung
              </span>
            </span>
          </Link>
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-5 text-[9px] text-[#382522] md:flex lg:gap-7"
          >
            <Link className="hover:text-[#850018]" href="/#hero">
              Beranda
            </Link>
            <Link className="hover:text-[#850018]" href="/#tentang-kami">
              Tentang Kami
            </Link>
            <Link
              aria-current="page"
              className="font-semibold text-[#850018]"
              href="/#layanan"
            >
              Layanan
            </Link>
            <Link className="hover:text-[#850018]" href="/artikel">
              Artikel
            </Link>
            <Link className="hover:text-[#850018]" href="/#kontak">
              Kontak Kami
            </Link>
          </nav>
          <Link
            href="/jadwalkan-bekam"
            className="shrink-0 rounded-md bg-[#850018] px-4 py-2 text-[9px] font-medium text-white transition-colors hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
          >
            Jadwalkan Bekam
          </Link>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1200px] flex-1 px-5 pb-10 pt-7 md:px-[38px] md:pt-16">
        <nav aria-label="Pilihan layanan" className="flex flex-wrap gap-2">
          {services.map((item) => (
            <Link
              key={item.slug}
              href={`/layanan/${item.slug}`}
              aria-current={item.slug === service.slug ? "page" : undefined}
              className={`whitespace-nowrap rounded-md border px-4 py-1.5 text-[8px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018] ${
                item.slug === service.slug
                  ? "border-[#850018] bg-[#850018] text-white"
                  : "border-[#efc9c5] bg-white text-[#5b3933] hover:bg-[#fff0f0]"
              }`}
            >
              {item.title === "Bekam Metode TIKSAR"
                ? "Bekam TIKSAR"
                : item.title}
            </Link>
          ))}
        </nav>

        <div className="mt-7 grid gap-7 md:grid-cols-[1.43fr_1fr] md:gap-8">
          <div>
            <p className="mb-2 w-fit rounded-full bg-[#c9ebd0] px-2.5 py-1 text-[8px] font-medium uppercase tracking-wide text-[#46634a]">
              {service.category}
            </p>
            <h1 className="font-serif text-[23px] font-bold leading-tight tracking-[-0.025em] text-[#35211e] sm:text-[26px]">
              {service.title}
            </h1>
            <p className="mt-1.5 text-[10px] leading-[1.55] text-[#745e58] sm:text-[11px]">
              {service.description}
            </p>

            <section className="mt-4 rounded-lg border border-[#edc9c4] bg-white p-4">
              <h2 className="text-[14px] font-semibold leading-tight text-[#382522]">
                Tahapan Pelayanan
                {service.slug === "bekam-tiksar" ? " (SOP TIKSAR)" : ""}
              </h2>
              <ol className="mt-2.5 space-y-2 pl-3.5 text-[9px] leading-[1.5] text-[#745e58]">
                {service.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            <section className="mt-3.5 rounded-lg border border-[#efceca] bg-[#fff0f0] p-4">
              <h2 className="text-[14px] font-semibold leading-tight text-[#382522]">
                Cocok untuk Keluhan
              </h2>
              <ul className="mt-2.5 grid grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-2">
                {service.complaints.map((complaint) => (
                  <li
                    key={complaint}
                    className="flex items-start gap-2 text-[9px] leading-[1.45] text-[#493630]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#426a4e]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <circle cx="8" cy="8" r="5.5" />
                      <path d="m5.5 8 1.7 1.7L10.7 6" />
                    </svg>
                    {complaint}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-4 md:pt-0">
            <Image
              src="/images/cupping-set.svg"
              alt="Perlengkapan bekam yang tertata di ruang terapi"
              width={800}
              height={560}
              sizes="(max-width: 767px) calc(100vw - 40px), 40vw"
              loading="eager"
              fetchPriority="high"
              className="aspect-[2.05/1] w-full rounded-lg border border-[#e7d2c1] object-cover"
            />
            <section
              aria-label="Ringkasan layanan"
              className="rounded-lg border border-[#edc9c4] bg-white p-4"
            >
              <dl className="divide-y divide-[#efd4d0] text-[9px]">
                <div className="flex items-center justify-between gap-3 py-2 first:pt-0">
                  <dt className="text-[#745e58]">Estimasi Durasi</dt>
                  <dd className="font-mono font-medium text-[#382522]">
                    {service.duration}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <dt className="text-[#745e58]">Biaya Layanan</dt>
                  <dd className="text-right text-[13px] font-semibold text-[#850018]">
                    {service.price}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2 last:pb-2.5">
                  <dt className="text-[#745e58]">Terapis</dt>
                  <dd className="text-right text-[#382522]">
                    {service.therapist}
                  </dd>
                </div>
              </dl>
              <Link
                href={`/jadwalkan-bekam?layanan=${service.slug}`}
                className="mt-1 flex min-h-8 items-center justify-center rounded-md bg-[#850018] px-3 py-2 text-center text-[9px] font-medium text-white transition-colors hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
              >
                Jadwalkan Layanan Ini
              </Link>
              <a
                href={`https://wa.me/6288213943724?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-8 items-center justify-center gap-1.5 rounded-md bg-[#426a4e] px-3 py-2 text-center text-[9px] font-medium text-white transition-colors hover:bg-[#36583f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#426a4e]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M4 4.5h12v9H9l-4 2v-11Z" />
                  <path d="M7 7.5h6M7 10h4" />
                </svg>
                Tanya Admin via WhatsApp
              </a>
            </section>
          </aside>
        </div>
      </div>

      <footer className="bg-[#392a29] px-5 py-5 text-[8px] text-[#d4bfba] md:px-[38px]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p>© 2026 Sehat Tanpa Debat – Bekam Metode TIKSAR.</p>
          <p className="max-w-[650px]">
            Informasi bersifat edukatif dan bukan pengganti saran dokter atau
            tenaga kesehatan profesional.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default function ServicePage({ params }: ServicePageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fffaf8]" aria-busy="true">
          <p className="sr-only" role="status">
            Memuat detail layanan
          </p>
        </main>
      }
    >
      <ServicePageContent params={params} />
    </Suspense>
  );
}
