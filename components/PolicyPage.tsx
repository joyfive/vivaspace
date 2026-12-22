import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PolicyBody } from "@/components/PolicyBody";
import { company } from "@/data/company";
import {
  type Locale,
  locales,
  type PolicyDocument,
  resolveLocale,
} from "@/data/legal/types";
import { shareImage } from "@/lib/seo";

/**
 * 제품별 개인정보처리방침 · 이용약관 페이지 공용 틀.
 * 라우트 파일은 문서와 경로만 넘기고, 레이아웃 · 언어 전환 · 메타데이터는
 * 모두 여기서 맡습니다.
 */
export type PolicyPageConfig = {
  path: string;
  /** 제목 위 라틴 라벨 */
  eyebrow: string;
  /** 뒤로 가기 링크 */
  service: { name: string; href: string };
  documents: Record<Locale, PolicyDocument>;
  email: string;
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** 국문이 기본이라 쿼리 없이도 열립니다. */
function hrefFor(path: string, locale: Locale) {
  return locale === "ko" ? path : `${path}?lan=${locale}`;
}

export async function policyMetadata(
  { path, documents }: PolicyPageConfig,
  searchParams: SearchParams,
): Promise<Metadata> {
  const locale = resolveLocale((await searchParams).lan);
  const doc = documents[locale];

  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: hrefFor(path, locale),
      languages: {
        ko: hrefFor(path, "ko"),
        en: hrefFor(path, "en"),
      },
    },
    openGraph: {
      type: "article",
      url: `${company.siteUrl}${hrefFor(path, locale)}`,
      title: doc.title,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [shareImage],
    },
  };
}

export async function PolicyPage({
  config,
  searchParams,
}: {
  config: PolicyPageConfig;
  searchParams: SearchParams;
}) {
  const { path, eyebrow, service, documents, email } = config;
  const locale = resolveLocale((await searchParams).lan);
  const doc = documents[locale];

  return (
    <>
      <Container wide>
        <header className="border-b border-line pb-10 pt-16 sm:pt-24">
          <nav aria-label="이동 경로" className="mb-12">
            <Link
              href={service.href}
              className="group meta inline-flex items-center gap-2 text-faint transition-colors hover:text-ink"
            >
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              >
                ←
              </span>
              {service.name}
            </Link>
          </nav>

          <p className="eyebrow">{eyebrow}</p>
          <h1
            lang={locale}
            className="display mt-6 max-w-3xl text-[clamp(2rem,5vw,3.25rem)] text-ink"
          >
            {doc.title}
          </h1>
          <p className="meta mt-6 text-faint">
            {doc.effectiveLabel} · {doc.effectiveDate}
          </p>

          <LanguageTabs path={path} documents={documents} current={locale} />
        </header>
      </Container>

      <Container wide>
        <div className="pb-24 pt-14 sm:pb-32">
          {/* 본문은 읽기 좋은 폭으로 제한하되 좌측 기준선은 헤더와 맞춥니다. */}
          <article lang={locale} className="legal-prose max-w-[46rem]">
            <PolicyBody
              intro={doc.intro}
              sections={doc.sections}
              email={email}
            />
          </article>
        </div>
      </Container>
    </>
  );
}

/**
 * 언어 전환. 쿼리(`?lan=`)만 바꾸는 실제 링크라 각 언어가 고유 URL 을 가지고
 * 자바스크립트 없이도 동작합니다.
 */
function LanguageTabs({
  path,
  documents,
  current,
}: {
  path: string;
  documents: Record<Locale, PolicyDocument>;
  current: Locale;
}) {
  return (
    <nav aria-label="언어 선택" className="mt-10">
      <ul className="inline-flex overflow-hidden rounded-full border border-line-strong">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                href={hrefFor(path, locale)}
                hrefLang={locale}
                aria-current={active ? "true" : undefined}
                className={`block px-5 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                  active
                    ? "bg-ink text-bg"
                    : "text-faint hover:bg-surface hover:text-ink"
                }`}
              >
                {documents[locale].tabLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
