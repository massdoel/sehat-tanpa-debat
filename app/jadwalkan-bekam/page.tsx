import { Suspense } from "react";
import Link from "next/link";
import AppointmentForm from "../appointment-form";
import { getServiceBySlug } from "../services";

type SchedulePageProps = {
  searchParams: Promise<{ layanan?: string | string[] }>;
};

async function SelectedAppointmentForm({
  searchParams,
}: SchedulePageProps) {
  const { layanan } = await searchParams;
  const selectedService =
    typeof layanan === "string" ? getServiceBySlug(layanan)?.title : undefined;

  return <AppointmentForm selectedService={selectedService} />;
}

export default function ScheduleCuppingPage({
  searchParams,
}: SchedulePageProps) {
  return (
    <main className="flex min-h-screen flex-col bg-[#fffaf8] text-[#382522]">
      <header className="border-b border-[#e8cbc5]">
        <div className="mx-auto flex min-h-20 w-full max-w-[1152px] items-center justify-between gap-2 px-5 sm:gap-4 sm:px-8 lg:px-0">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e8cbc5] bg-white text-[#850018] sm:h-11 sm:w-11">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              >
                <path d="M6 8h12l-1.2 9.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z" />
                <path d="M8 8c.4-2.7 1.7-4 4-4s3.6 1.3 4 4M9 11h6M10 14h4" />
              </svg>
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="font-serif text-xs font-bold sm:text-lg">Sehat Tanpa Debat</span>
              <span className="hidden text-xs text-[#806963] sm:inline">
                Bekam Metode TIKSAR &amp; Totok Punggung
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-xs font-medium text-[#66534e] lg:flex"
          >
            <Link href="/#hero" className="hover:text-[#850018]">Beranda</Link>
            <Link href="/#tentang-kami" className="hover:text-[#850018]">Tentang Kami</Link>
            <Link href="/#layanan" className="hover:text-[#850018]">Layanan</Link>
            <Link href="/#artikel" className="hover:text-[#850018]">Artikel</Link>
            <Link href="/#kontak" className="hover:text-[#850018]">Kontak Kami</Link>
          </nav>

          <Link
            href="/jadwalkan-bekam"
            className="shrink-0 rounded-lg bg-[#850018] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018] sm:px-5"
          >
            Jadwalkan Bekam
          </Link>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-[1152px] flex-1 items-start gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1.35fr_0.95fr] md:gap-8 md:py-16 lg:px-0">
        <Suspense fallback={<AppointmentForm />}>
          <SelectedAppointmentForm searchParams={searchParams} />
        </Suspense>

        <aside className="space-y-6">
          <section className="rounded-xl border border-[#e8cbc5] bg-[#fff0f0] p-6">
            <h2 className="mb-3 text-lg font-bold">Lokasi &amp; Jam Layanan</h2>
            <h3 className="text-sm font-semibold">Sehat Tanpa Debat</h3>
            <p className="text-base leading-relaxed text-[#66534e]">
              Darul Hidayah, Jl. Kota Bambu Utara IV Gg. Mushola No.14,
              RT.10/RW.6, Kota Bambu Utara, Kec. Palmerah, Kota Jakarta Barat,
              Daerah Khusus Ibukota Jakarta 11420
            </p>
            <h3 className="mt-2 text-sm font-semibold">Jam Operasional:</h3>
            <p className="text-sm text-[#66534e]">Senin – Sabtu, 08.00 – 20.00 WIB</p>
          </section>

          <section className="rounded-xl border border-[#e8cbc5] bg-white p-6">
            <h2 className="mb-2 text-base font-semibold">Catatan Sebelum Datang</h2>
            <ul className="space-y-1 pl-4 text-xs leading-relaxed text-[#66534e]">
              <li>Makan ringan 1–2 jam sebelum sesi terapi.</li>
              <li>Minum air putih hangat yang cukup.</li>
              <li>Seluruh jarum dan sarung tangan bersifat steril sekali pakai.</li>
            </ul>
          </section>
        </aside>
      </section>

      <footer className="bg-[#392a29] px-5 pb-9 pt-8 text-xs text-[#d4bfba] sm:px-8">
        <div className="mx-auto flex w-full max-w-[1152px] flex-col justify-between gap-3 md:flex-row md:items-center">
          <p>© 2026 Sehat Tanpa Debat – Bekam Metode TIKSAR.</p>
          <p className="max-w-[650px]">
            Informasi di halaman ini bersifat edukatif dan bukan pengganti saran dokter atau tenaga kesehatan profesional.
          </p>
        </div>
      </footer>
    </main>
  );
}
