import Image from "next/image";
import Link from "next/link";
import QuickBookingForm from "./quick-booking-form";
import ThemeToggle from "./theme-toggle";

const services = [
  {
    category: "Layanan Klinik",
    title: "Bekam Sunnah",
    duration: "1 Jam",
    description:
      "Terapi bekam pada titik-titik sunnah nabawi dengan prosedur steril sekali pakai untuk menjaga kebugaran tubuh dan melancarkan peredaran darah.",
    note: "Durasi 1 Jam",
  },
  {
    category: "Metode Utama",
    title: "Bekam TIKSAR",
    duration: "1,5 - 2 Jam",
    description:
      "Terapi bekam berbasis Titik Keluhan dan Sadar Rasa secara menyeluruh untuk meredakan pegal menahun, ketegangan bahu-leher, dan keluhan spesifik.",
    note: "Durasi 1,5 - 2 Jam",
  },
  {
    category: "Kunjungan Rumah",
    title: "Bekam Sunnah Homecare",
    duration: "Homecare",
    description:
      "Terapis pria maupun wanita bersertifikat datang langsung ke rumah Anda membawa koper standar alat bekam yang rapi dan tersegel steril.",
    note: "Sesuai Gender",
  },
  {
    category: "Kunjungan Rumah",
    title: "Bekam TIKSAR Homecare",
    duration: "Homecare",
    description:
      "Penanganan lengkap metode TIKSAR berbasis titik keluhan dan sadar rasa langsung di kediaman Anda dengan durasi terapi yang leluasa.",
    note: "Durasi 1,5 - 2 Jam",
  },
  {
    category: "Pendampingan",
    title: "Konsultasi",
    duration: "30 - 45 Menit",
    description:
      "Sesi tanya jawab dan pemetaan keluhan kesehatan secara tenang untuk menentukan jenis terapi yang paling sesuai dan aman bagi kondisi Anda.",
    note: "Privat & Terarah",
  },
  {
    category: "Terapi Punggung",
    title: "Totok Punggung",
    duration: "45 - 60 Menit",
    description:
      "Penekanan titik-titik saraf di sepanjang area punggung secara terukur untuk mengurai sumbatan otot, melancarkan peredaran darah, dan meredakan ketegangan tanpa jarum.",
    note: "Tanpa Jarum",
  },
];

const articles = [
  {
    date: "18 Des 2026",
    title: "Mengenal Metode TIKSAR: Titik Keluhan & Sadar Rasa",
    summary:
      "Bagaimana membaca sinyal rasa nyeri tubuh membantu terapis menentukan titik bekam secara tepat tanpa prosedur yang berlebihan.",
  },
  {
    date: "11 Des 2026",
    title: "Mengenali ‘Alarm’ Tubuh & Persiapan Sebelum Bekam",
    summary:
      "Panduan mengenali sinyal kelelahan tubuh, minum air hangat, jeda makan sebelum terapi, serta pemulihan setelah sesi selesai.",
  },
  {
    date: "04 Des 2026",
    title: "Standar Koper, Sterilisasi Alat & Adab Pelayanan",
    summary:
      "Mengapa koper standar, jarum sekali pakai, dan desinfeksi koper menjadi syarat utama terapi yang aman.",
  },
];

const gallery = [
  {
    category: "Thibbun Nabawi",
    title: "Rahasia Kesembuhan Bekam",
    image: "poster-rahasia.jpg",
  },
  {
    category: "Riwayat Sunnah",
    title: "WIB: Tanggal Sunnah Bekam",
    image: "poster-wib.jpg",
  },
  {
    category: "Manfaat Terapi",
    title: "Manfaat Bekam bagi Tubuh",
    image: "poster-manfaat.jpg",
  },
  {
    category: "Titik Keluhan",
    title: "Nyeri Leher & Pundak",
    image: "poster-nyeri-leher.jpg",
  },
  {
    category: "Titik Keluhan",
    title: "Bahu Kaku Jangan Diabaikan",
    image: "poster-bahu-kaku.jpg",
  },
  {
    category: "Kesehatan Wanita",
    title: "Sakit Punggung pada Wanita",
    image: "poster-wanita.jpg",
  },
  {
    category: "Pola Hidup",
    title: "Kenali ‘Alarm’ Tubuh",
    image: "poster-alarm-tubuh.jpg",
  },
  {
    category: "Sadar Rasa",
    title: "Mengenali Stres & Titik Detok",
    image: "poster-stres.jpg",
  },
  {
    category: "Anatomi TIKSAR",
    title: "Titik Bekam Qithon (L4-S1)",
    image: "poster-qithon.jpg",
  },
  {
    category: "Edukasi Keluhan",
    title: "Asma (Sesak Nafas)",
    image: "poster-asma.jpg",
  },
  {
    category: "Edukasi Keluhan",
    title: "Cegukan & Diafragma",
    image: "poster-cegukan.jpg",
  },
  {
    category: "Kesehatan Wanita",
    title: "Pendekatan Holistik Wanita",
    image: "poster-lemah-syahwat.jpg",
  },
];

const testimonials = [
  {
    quote:
      "Awalnya saya ragu karena baru pertama kali bekam, tetapi terapinya sangat tenang dan menjelaskan setiap langkah dengan sopan. Pegal di bahu dan leher langsung terasa jauh lebih ringan.",
    name: "Hendra Wijaya",
    detail: "Karyawan Swasta • Kediri",
  },
  {
    quote:
      "Layanan homecare-nya sangat membantu untuk orang tua saya yang sulit bepergian. Peralatannya bersih, terapinya menjaga adab, dan tidak ada kesan terburu-buru selama sesi.",
    name: "Siti Aminah",
    detail: "Pendidik • Malang",
  },
  {
    quote:
      "Materi pelatihannya langsung menyentuh praktik lapangan. Filosofi sehat tanpa debat membuat kami sebagai praktisi lebih fokus melayani dan terus mengasah keterampilan.",
    name: "Ahmad Fauzi",
    detail: "Peserta Pelatihan • Surabaya",
  },
];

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

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-[8px] font-medium uppercase tracking-wide text-[#426a4e]">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <header className="border-b border-[#f0d7d3] bg-[#fffaf8]">
        <div className="mx-auto flex min-h-16 max-w-[1200px] items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link href="#hero" className="flex items-center gap-2">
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
            <Link className="hover:text-[#850018]" href="#hero">
              Beranda
            </Link>
            <Link className="hover:text-[#850018]" href="#tentang-kami">
              Tentang Kami
            </Link>
            <Link className="hover:text-[#850018]" href="#layanan">
              Layanan
            </Link>
            <Link className="hover:text-[#850018]" href="#artikel">
              Artikel
            </Link>
            <Link className="hover:text-[#850018]" href="#kontak">
              Kontak Kami
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              href="#kontak"
              className="rounded-md bg-[#850018] px-4 py-2 text-[9px] font-medium text-white transition-colors hover:bg-[#6f0014]"
            >
              Jadwalkan Bekam
            </Link>
          </div>
        </div>
      </header>

      <section
        id="hero"
        className="border-b border-[#f0d7d3] bg-[#fffaf8] px-5 pb-10 pt-9 text-center md:px-[38px]"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="mx-auto mb-4 w-fit rounded-full bg-[#c9ebd0] px-3 py-1 text-[8px] text-[#46634a]">
            Sehat Tanpa Debat • Berdiri Sejak 2018
          </p>
          <h1 className="mx-auto max-w-[620px] font-serif text-[32px] font-bold leading-[1.05] tracking-[-0.04em] text-[#35211e] sm:text-[36px]">
            Selamat datang di
            <br />
            Sehat Tanpa Debat
          </h1>
          <p className="mx-auto mt-4 max-w-[390px] text-[10px] leading-[1.65] text-[#755f5a] sm:text-[11px]">
            Bekam metode TIKSAR: fokus pada landasan sendiri, tanpa sibuk
            membandingkan cara orang lain. Kami terus bergerak melayani
            masyarakat dengan ilmu, keterampilan, dan adab.
          </p>
          <div className="mt-4 flex items-center justify-center gap-2.5">
            <Link
              href="#kontak"
              className="rounded-md bg-[#850018] px-4 py-2.5 text-[9px] font-medium text-white transition-colors hover:bg-[#6f0014]"
            >
              Jadwalkan Bekam
            </Link>
            <Link
              href="#layanan"
              className="rounded-md border border-[#efc9c5] bg-white px-4 py-2.5 text-[9px] font-medium text-[#382522] transition-colors hover:bg-[#fff2ef]"
            >
              Mengenal TIKSAR
            </Link>
          </div>
          <Image
            src="/images/therapy-room.svg"
            alt="Ilustrasi ruang terapi bekam yang tenang"
            width={1280}
            height={480}
            preload
            sizes="(max-width: 767px) calc(100vw - 40px), 692px"
            className="mt-6 aspect-[2.74/1] w-full rounded-lg border border-[#e7d2c1] object-cover"
          />
        </div>
      </section>

      <section
        id="tentang-kami"
        className="border-b border-[#f0d7d3] bg-white px-5 py-10 md:px-[38px] md:py-[50px]"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-5 md:grid-cols-[0.82fr_1.18fr] md:gap-5">
          <Image
            src="/images/cupping-set.svg"
            alt="Ilustrasi alat bekam yang tertata di ruang terapi"
            width={800}
            height={560}
            sizes="(max-width: 767px) 100vw, 40vw"
            className="aspect-[1.2/1] w-full rounded-lg border border-[#ecd5ca] object-cover"
          />
          <div>
            <SectionEyebrow>Tentang Kami</SectionEyebrow>
            <h2 className="font-serif text-[23px] font-bold leading-[1.12] tracking-[-0.025em] text-[#35211e]">
              Sehat Tanpa Debat —
              <br />
              Bekam Metode TIKSAR
            </h2>
            <p className="mt-3 text-[10px] leading-[1.55] text-[#745e58]">
              TIKSAR adalah metode bekam berbasis{" "}
              <strong className="font-semibold text-[#493630]">
                Titik Keluhan dan Sadar Rasa
              </strong>
              . Kami berpegang teguh pada landasan sendiri tanpa sibuk
              membandingkan cara orang lain, agar setiap praktisi dan pasien
              merasakan ketenangan selama proses terapi.
            </p>
            <p className="mt-2 text-[10px] leading-[1.55] text-[#745e58]">
              Didirikan pada tahun <strong>2018</strong> oleh{" "}
              <strong>Umi Nadhroh</strong> di Pare, Kabupaten Kediri, Jawa
              Timur, Sehat Tanpa Debat tumbuh dari gerakan pelayanan masyarakat
              yang mengutamakan ilmu yang teruji, keterampilan tangan yang
              terlatih, serta adab terhadap setiap pasien.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[#efceca] bg-[#fffaf8] px-2.5 py-2.5">
                <p className="text-[9px] font-semibold text-[#850018]">2018</p>
                <p className="mt-1 text-[8px] leading-relaxed text-[#806963]">
                  Tahun berdiri di Pare, Kediri
                </p>
              </div>
              <div className="rounded-lg border border-[#efceca] bg-[#fffaf8] px-2.5 py-2.5">
                <p className="text-[10px] font-semibold text-[#382522]">
                  Umi Nadhroh
                </p>
                <p className="mt-1 text-[8px] leading-relaxed text-[#806963]">
                  Pendiri Sehat Tanpa Debat
                </p>
              </div>
              <div className="rounded-lg border border-[#efceca] bg-[#fffaf8] px-2.5 py-2.5">
                <p className="text-[10px] font-semibold text-[#382522]">
                  100% Steril
                </p>
                <p className="mt-1 text-[8px] leading-relaxed text-[#806963]">
                  Jarum &amp; SOP higienis terstandar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="layanan"
        className="bg-[#fffaf8] px-5 py-10 md:px-[38px] md:py-[38px]"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-5 flex items-end justify-between gap-5">
            <div>
              <SectionEyebrow>Layanan Kami</SectionEyebrow>
              <h2 className="font-serif text-[23px] font-bold leading-tight text-[#35211e]">
                Pilihan Terapi &amp; Pembinaan Praktisi
              </h2>
              <p className="mt-1 max-w-[430px] text-[9px] leading-relaxed text-[#745e58]">
                Setiap sesi diawali konsultasi singkat mengenai keluhan utama
                dan riwayat kesehatan untuk menentukan titik sasaran yang
                paling nyaman bagi Anda.
              </p>
            </div>
            <Link
              href="#kontak"
              className="mb-1 hidden shrink-0 rounded-md bg-[#850018] px-4 py-2.5 text-[9px] font-medium text-white transition-colors hover:bg-[#6f0014] sm:inline-flex"
            >
              Jadwalkan Bekam
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-lg border border-[#edc9c4] bg-white px-3.5 py-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[7px] font-medium uppercase tracking-wide text-[#426a4e]">
                    {service.category}
                  </p>
                  <p className="font-mono text-[7px] text-[#745e58]">
                    {service.duration}
                  </p>
                </div>
                <h3 className="mt-1 font-sans text-[13px] font-semibold leading-tight text-[#382522]">
                  {service.title}
                </h3>
                <p className="mt-2.5 min-h-[40px] text-[9px] leading-[1.55] text-[#745e58]">
                  {service.description}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-[#efd4d0] pt-2">
                  <span className="font-mono text-[7px] text-[#745e58]">
                    {service.note}
                  </span>
                  <Link
                    href="#kontak"
                    className="text-[8px] font-medium text-[#850018] hover:underline"
                  >
                    Detail Layanan <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="pilar"
        className="bg-[#fff0f0] px-5 py-10 md:px-[38px] md:py-[38px]"
      >
        <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-[0.82fr_1.18fr]">
          <div>
            <SectionEyebrow>Keunggulan Kami</SectionEyebrow>
            <h2 className="font-serif text-[23px] font-bold leading-[1.1] text-[#35211e]">
              Empat Pilar
              <br />
              Pelayanan TIKSAR
            </h2>
            <p className="mt-2 max-w-[280px] text-[9px] leading-[1.55] text-[#745e58]">
              Setiap terapi berlandaskan ketenangan sikap dan ketelitian kerja,
              sehingga pasien merasa aman sejak datang hingga selesai sesi.
            </p>
            <Image
              src="/images/poster-koper.jpg"
              alt="Poster edukasi koper standar alat bekam TIKSAR"
              width={768}
              height={768}
              sizes="(max-width: 767px) 100vw, 40vw"
              className="mt-4 aspect-square w-full max-w-[300px] rounded-lg border border-[#edc9c4] object-cover"
            />
          </div>

          <div className="space-y-2.5">
            <details
              open
              className="group rounded-lg border border-[#edc9c4] bg-white px-3.5 py-3.5"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-[11px] font-semibold text-[#382522]">
                Fokus pada landasan sendiri
                <span
                  aria-hidden="true"
                  className="text-[14px] font-normal text-[#850018] group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-[14px] font-normal text-[#850018] group-open:inline"
                >
                  ×
                </span>
              </summary>
              <p className="mt-3 text-[9px] leading-[1.55] text-[#745e58]">
                Kami menjalankan prosedur berdasarkan landasan keilmuan dan
                pengalaman klinis TIKSAR, tanpa sibuk membandingkan atau
                memperdebatkan metode orang lain. Energi kami dicurahkan
                sepenuhnya untuk kesembuhan dan kenyamanan pasien.
              </p>
            </details>
            {[
              "Tinggalkan yang tidak perlu",
              "Perkuat ilmu, latih keterampilan",
              "Jaga adab",
            ].map((pillar) => (
              <details
                key={pillar}
                className="group rounded-lg border border-[#edc9c4] bg-white px-3.5 py-3.5"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-[11px] font-semibold text-[#382522]">
                  {pillar}
                  <span
                    aria-hidden="true"
                    className="text-[14px] font-normal text-[#850018] group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden text-[14px] font-normal text-[#850018] group-open:inline"
                  >
                    ×
                  </span>
                </summary>
                <p className="mt-3 text-[9px] leading-[1.55] text-[#745e58]">
                  Kami menjaga ketelitian, terus mengasah keterampilan, dan
                  mengutamakan adab dalam setiap pelayanan.
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="artikel"
        className="bg-white px-5 py-10 md:px-[38px] md:py-[38px]"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Artikel Baru</SectionEyebrow>
              <h2 className="max-w-[380px] font-serif text-[23px] font-bold leading-[1.08] text-[#35211e]">
                Bacaan Kesehatan dari
                <br />
                Sehat Tanpa Debat
              </h2>
              <p className="mt-2 max-w-[390px] text-[9px] leading-relaxed text-[#745e58]">
                Temukan panduan praktis seputar terapi bekam, kesiapan tubuh
                sebelum sesi, dan perawatan kebugaran harian.
              </p>
            </div>
            <Link
              href="#galeri"
              className="mb-1 shrink-0 text-[8px] font-medium text-[#850018] hover:underline"
            >
              Lihat Semua 8 Artikel <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.title}
                className="rounded-lg border border-[#edc9c4] bg-[#fffaf8] p-3"
              >
                <p className="font-mono text-[7px] text-[#806963]">
                  {article.date}
                </p>
                <h3 className="mt-1.5 text-[12px] font-semibold leading-[1.2] text-[#382522]">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-[9px] leading-[1.45] text-[#745e58]">
                  {article.summary}
                </p>
                <Link
                  href="#galeri"
                  className="mt-2.5 inline-block text-[8px] font-medium text-[#850018] hover:underline"
                >
                  Baca Ringkasan <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>

          <div id="galeri" className="mt-5 border-t border-[#efd4d0] pt-4">
            <div className="mb-3 flex items-end justify-between gap-4">
              <div>
                <SectionEyebrow>Sinau Bareng TIKSAR</SectionEyebrow>
                <h3 className="font-serif text-[17px] font-bold leading-tight text-[#35211e]">
                  Galeri Poster Edukasi Kesehatan
                </h3>
              </div>
              <p className="hidden max-w-[270px] text-[8px] leading-relaxed text-[#745e58] sm:block">
                Klik salah satu poster untuk memperbesar dan membaca panduan
                titik keluhan serta edukasi bekam dari Umi Nadhroh.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {gallery.map((item) => (
                <a
                  key={item.image}
                  href={`/images/${item.image}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-lg border border-[#edc9c4] bg-[#fffaf8] transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
                >
                  <Image
                    src={`/images/${item.image}`}
                    alt={item.title}
                    width={768}
                    height={768}
                    loading="lazy"
                    sizes="(max-width: 639px) 45vw, (max-width: 767px) 30vw, 17vw"
                    className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-[1.02]"
                  />
                  <div className="px-1.5 py-1.5">
                    <p className="text-[7px] font-medium uppercase text-[#426a4e]">
                      {item.category}
                    </p>
                    <h4 className="mt-0.5 text-[9px] font-medium leading-tight text-[#382522]">
                      {item.title}
                    </h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="testimoni"
        className="border-y border-[#f0d7d3] bg-[#fffaf8] px-5 py-10 md:px-[38px] md:py-[38px]"
      >
        <div className="mx-auto max-w-[1200px]">
          <SectionEyebrow>Testimoni</SectionEyebrow>
          <h2 className="font-serif text-[23px] font-bold leading-tight text-[#35211e]">
            Apa Kata Mereka?
          </h2>
          <p className="mt-1 max-w-[460px] text-[9px] leading-relaxed text-[#745e58]">
            Pengalaman nyata pasien dan peserta pelatihan yang telah merasakan
            ketenangan layanan Bekam Metode TIKSAR.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-lg border border-[#edc9c4] bg-white px-3.5 py-3.5"
              >
                <blockquote className="text-[9px] leading-[1.55] text-[#493630]">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-3 border-t border-[#efd4d0] pt-2">
                  <p className="text-[10px] font-semibold text-[#382522]">
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-[8px] text-[#806963]">
                    {testimonial.detail}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="kontak"
        className="bg-white px-5 py-10 md:px-[38px] md:py-[38px]"
      >
        <div className="mx-auto grid max-w-[1200px] items-start gap-5 md:grid-cols-2">
          <div>
            <SectionEyebrow>Alamat Kami</SectionEyebrow>
            <h2 className="font-serif text-[23px] font-bold leading-[1.08] text-[#35211e]">
              Kunjungi Klinik atau
              <br />
              Hubungi via WhatsApp
            </h2>
            <p className="mt-2 max-w-[370px] text-[9px] leading-relaxed text-[#745e58]">
              Silakan buat janji terlebih dahulu agar kami dapat menyiapkan
              ruang terapi dan terapis yang sesuai dengan kebutuhan Anda.
            </p>

            <div className="mt-3 rounded-lg border border-[#edc9c4] bg-[#fffaf8] p-3.5">
              <div className="flex gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#850018]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <h3 className="text-[10px] font-semibold text-[#382522]">
                    TIKSAR Sehat Tanpa Debat
                  </h3>
                  <p className="mt-1 text-[9px] leading-[1.5] text-[#745e58]">
                    Darul Hidayah, Jl. Kota Batu Utara IV Gg. Mushola No.14,
                    RT.10/RW.6, Kota Bambu Utara, Kec. Palmerah, Kota Jakarta
                    Barat, Daerah Khusus Ibukota Jakarta 11420
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#850018]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <div>
                  <h3 className="text-[10px] font-semibold text-[#382522]">
                    Jam Operasional
                  </h3>
                  <p className="mt-1 text-[9px] leading-relaxed text-[#745e58]">
                    Senin - Sabtu: 08.00 - 20.00 WIB (Minggu dengan perjanjian)
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#850018]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 4h4l2 5-3 2a15 15 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 6c0-1 1-2 2-2Z" />
                </svg>
                <div>
                  <h3 className="text-[10px] font-semibold text-[#382522]">
                    Admin Pendaftaran
                  </h3>
                  <p className="mt-1 text-[9px] text-[#745e58]">
                    +62 882-1394-3724
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/6288213943724"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#416c50] px-3.5 py-2 text-[9px] font-medium text-white transition-colors hover:bg-[#345940]"
            >
              <span aria-hidden="true">▣</span>
              Chat WhatsApp
            </a>
          </div>

          <QuickBookingForm />
        </div>
      </section>

      <footer className="bg-[#392a29] px-5 py-7 text-[#f4e9e6] md:px-[38px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-6 sm:grid-cols-[1.6fr_1fr_1.2fr]">
            <div>
              <Link href="#hero" className="flex items-center gap-2">
                <BrandMark />
                <span className="flex flex-col leading-tight">
                  <span className="font-serif text-[13px] font-bold">
                    Sehat Tanpa Debat
                  </span>
                  <span className="text-[7px] text-[#d4bfba]">
                    Bekam Metode TIKSAR &amp; Totok Punggung
                  </span>
                </span>
              </Link>
              <p className="mt-3 max-w-[245px] text-[8px] leading-[1.5] text-[#d4bfba]">
                Fokus pada landasan sendiri, tinggalkan yang tidak perlu,
                perkuat ilmu, latih keterampilan, dan jaga adab dalam melayani
                masyarakat.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-[10px] font-semibold">Menu</h2>
              <ul className="space-y-1 text-[8px] text-[#d4bfba]">
                <li><Link href="#hero" className="hover:text-white">Beranda</Link></li>
                <li><Link href="#tentang-kami" className="hover:text-white">Tentang Kami</Link></li>
                <li><Link href="#artikel" className="hover:text-white">Artikel</Link></li>
                <li><Link href="#testimoni" className="hover:text-white">Testimoni</Link></li>
                <li><Link href="#kontak" className="hover:text-white">Kontak Kami</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-2 text-[10px] font-semibold">Layanan Terapi</h2>
              <ul className="grid grid-cols-2 gap-x-2 gap-y-1 text-[8px] text-[#d4bfba]">
                <li>Bekam Sunnah (1 Jam)</li>
                <li>Bekam TIKSAR (1,5-2 Jam)</li>
                <li>Bekam Sunnah Homecare</li>
                <li>Bekam TIKSAR Homecare</li>
                <li>Akupuntur Biolistrik</li>
                <li>Bekam &amp; Ruqyah</li>
                <li>Konsultasi</li>
                <li>Gurah</li>
                <li>Totok Punggung</li>
              </ul>
            </div>
          </div>
          <div className="mt-5 flex flex-col justify-between gap-2 border-t border-white/15 pt-3 text-[7px] text-[#d4bfba] sm:flex-row">
            <p>© 2026 Sehat Tanpa Debat - Bekam Metode TIKSAR.</p>
            <p className="max-w-[440px]">
              Informasi di halaman ini bersifat edukatif dan bukan pengganti
              saran dokter atau tenaga kesehatan profesional.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
