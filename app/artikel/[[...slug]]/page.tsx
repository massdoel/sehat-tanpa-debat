import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { healthArticles } from "../../articles";

type ArticlePageProps = {
  params: Promise<{ slug?: string[] }>;
};

function getArticle(slug: string[] | undefined) {
  if (!slug?.length) {
    return healthArticles[0];
  }

  if (slug.length !== 1) {
    return undefined;
  }

  return healthArticles.find((article) => article.slug === slug[0]);
}

export function generateStaticParams() {
  return [
    { slug: [] },
    ...healthArticles.map((article) => ({ slug: [article.slug] })),
  ];
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return {
      title: "Artikel tidak ditemukan | Sehat Tanpa Debat",
    };
  }

  return {
    title: `${article.title} | Sehat Tanpa Debat`,
    description: article.summary,
    openGraph: {
      title: `${article.title} | Sehat Tanpa Debat`,
      description: article.summary,
      images: [`/images/${article.image}`],
    },
  };
}

function ArticleNavigationCard({
  article,
  active,
}: {
  article: (typeof healthArticles)[number];
  active: boolean;
}) {
  return (
    <Link
      href={`/artikel/${article.slug}`}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-[88px] items-center gap-3 rounded-lg border p-2 transition-colors hover:border-[#850018] ${
        active
          ? "border-[#850018] bg-white"
          : "border-[#edc9c4] bg-white/70"
      }`}
    >
      <Image
        src={`/images/${article.image}`}
        alt={article.imageAlt}
        width={96}
        height={96}
        sizes="64px"
        className="h-16 w-16 shrink-0 rounded-md border border-[#f0d7d3] object-cover"
      />
      <span className="min-w-0">
        <span className="block font-mono text-[0.6875rem] text-[#745e58]">
          {article.date}
        </span>
        <span className="mt-1 block text-sm font-medium leading-[1.3] text-[#382522]">
          {article.title}
        </span>
      </span>
    </Link>
  );
}

function ArticleHeader() {
  return (
    <header className="border-b border-[#f0d7d3] bg-[#fffaf8]">
      <div className="mx-auto flex min-h-20 max-w-[1152px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-3 md:flex-nowrap md:px-0">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#f0d1cd] bg-white text-[#850018]">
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
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-bold text-[#382522]">
              Sehat Tanpa Debat
            </span>
            <span className="text-[0.6875rem] text-[#76635e]">
              Bekam Metode TIKSAR &amp; Totok Punggung
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="order-3 flex w-full gap-6 overflow-x-auto whitespace-nowrap text-xs text-[#382522] md:order-none md:w-auto md:overflow-visible"
        >
          <Link className="hover:text-[#850018]" href="/#hero">
            Beranda
          </Link>
          <Link className="hover:text-[#850018]" href="/#tentang-kami">
            Tentang Kami
          </Link>
          <Link className="hover:text-[#850018]" href="/#layanan">
            Layanan
          </Link>
          <Link
            aria-current="page"
            className="font-semibold text-[#850018]"
            href="/artikel"
          >
            Artikel
          </Link>
          <Link className="hover:text-[#850018]" href="/#kontak">
            Kontak Kami
          </Link>
        </nav>

        <Link
          href="/jadwalkan-bekam"
          className="shrink-0 rounded-md bg-[#850018] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
        >
          Jadwalkan Bekam
        </Link>
      </div>
    </header>
  );
}

function ArticleFooter() {
  return (
    <footer className="bg-[#392a29] px-5 py-5 text-xs text-[#d4bfba] md:px-8">
      <div className="mx-auto flex max-w-[1152px] flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p>© 2026 Sehat Tanpa Debat - Bekam Metode TIKSAR.</p>
        <p className="max-w-[740px]">
          Informasi di halaman ini bersifat edukatif dan bukan pengganti saran
          dokter atau tenaga kesehatan profesional.
        </p>
      </div>
    </footer>
  );
}

async function HealthArticlesContent({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <main>
        <div className="mx-auto grid max-w-[1152px] items-start gap-8 px-5 pb-8 pt-10 md:px-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(300px,1fr)] lg:pt-16">
          <article className="min-w-0 rounded-lg border border-[#edc9c4] bg-white p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="rounded-full bg-[#c9ebd0] px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-wide text-[#46634a]">
                {article.category}
              </span>
              <span className="font-mono text-xs text-[#745e58]">
                {article.date}
              </span>
            </div>

            <h1 className="mt-3 font-serif text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-[#35211e] sm:text-[1.9rem]">
              {article.titleLines ? (
                article.titleLines.map((line) => (
                  <span key={line} className="sm:block">
                    {line}{" "}
                  </span>
                ))
              ) : (
                article.title
              )}
            </h1>
            <p className="mt-2 text-xs text-[#745e58]">
              Ditulis oleh Tim Edukasi Sehat Tanpa Debat
            </p>

            <div className="my-5 border-t border-[#efd4d0]" />

            <Image
              src={`/images/${article.image}`}
              alt={article.imageAlt}
              width={1152}
              height={768}
              preload
              sizes="(max-width: 767px) calc(100vw - 56px), (max-width: 1152px) 65vw, 758px"
              className="aspect-[3/2] w-full rounded-lg border border-[#edc9c4] object-cover"
            />

            <div className="mt-5 space-y-4 text-sm leading-[1.55] text-[#745e58]">
              {article.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-md border border-[#edc9c4] bg-[#fff0f0] p-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-sm font-semibold text-[#382522]">
                  Ingin berkonsultasi mengenai keluhan Anda?
                </h2>
                <p className="mt-1 text-xs text-[#745e58]">
                  Jadwalkan sesi bersama terapis pria atau wanita Sehat Tanpa
                  Debat.
                </p>
              </div>
              <Link
                href="/jadwalkan-bekam"
                className="shrink-0 rounded-md bg-[#850018] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#6f0014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
              >
                Buat Janji Temu
              </Link>
            </div>
          </article>

          <aside aria-labelledby="other-articles-heading">
            <h2
              id="other-articles-heading"
              className="mb-3 text-lg font-bold text-[#382522]"
            >
              Artikel Lainnya ({healthArticles.length})
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {healthArticles.map((otherArticle) => (
                <ArticleNavigationCard
                  key={otherArticle.slug}
                  article={otherArticle}
                  active={otherArticle.slug === article.slug}
                />
              ))}
            </div>
          </aside>
        </div>

        <section
          id="pustaka"
          aria-labelledby="library-heading"
          className="border-t border-[#f0d7d3] px-5 py-8 md:px-8"
        >
          <div className="mx-auto max-w-[1152px]">
            <p className="mb-1 text-[0.6875rem] font-medium uppercase tracking-wide text-[#426a4e]">
              Pustaka Edukasi
            </p>
            <h2
              id="library-heading"
              className="font-serif text-2xl font-bold leading-tight text-[#35211e]"
            >
              Semua Artikel Kesehatan &amp; Poster TIKSAR
            </h2>

            <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-6">
              {healthArticles.map((libraryArticle) => (
                <article
                  key={libraryArticle.slug}
                  className="mx-auto flex w-full max-w-[220px] flex-col overflow-hidden rounded-lg border border-[#edc9c4] bg-white"
                >
                  <Link
                    href={`/artikel/${libraryArticle.slug}`}
                    className="group"
                    aria-label={`Baca artikel: ${libraryArticle.title}`}
                  >
                    <Image
                      src={`/images/${libraryArticle.image}`}
                      alt={libraryArticle.imageAlt}
                      width={768}
                      height={768}
                      loading="lazy"
                      sizes="(max-width: 639px) 45vw, (max-width: 1023px) 28vw, 220px"
                      className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="font-mono text-[0.6875rem] text-[#745e58]">
                      {libraryArticle.date}
                    </p>
                    <h3 className="mt-1.5 text-sm font-medium leading-[1.3] text-[#382522]">
                      {libraryArticle.title}
                    </h3>
                    <Link
                      href={`/artikel/${libraryArticle.slug}`}
                      className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-[#850018] hover:underline"
                    >
                      Baca Artikel <span aria-hidden="true">↑</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
    </main>
  );
}

function ArticlePageFallback() {
  return (
    <main
      aria-label="Memuat artikel"
      className="mx-auto min-h-[480px] max-w-[1152px] px-5 pb-8 pt-10 md:px-8 lg:pt-16"
    >
      <div className="rounded-lg border border-[#edc9c4] bg-white p-8 text-sm text-[#745e58]">
        Memuat artikel edukasi...
      </div>
    </main>
  );
}

export default function HealthArticlesPage(props: ArticlePageProps) {
  return (
    <div className="min-h-screen bg-[#fffaf8] text-[#382522]">
      <ArticleHeader />
      <Suspense fallback={<ArticlePageFallback />}>
        <HealthArticlesContent params={props.params} />
      </Suspense>
      <ArticleFooter />
    </div>
  );
}
