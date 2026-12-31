import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLink } from "@/components/ArrowLink";
import { Container } from "@/components/Container";
import { company } from "@/data/company";
import {
  getService,
  pendingPlatforms,
  platformLabel,
  serviceShareImage,
} from "@/data/services";

type ShareProps = {
  slug: string;
  title: string;
  description: string;
  image?: NonNullable<ReturnType<typeof serviceShareImage>>;
};

/* Play Console 획득 보고서에서 공유 페이지 유입을 따로 볼 수 있도록 referrer 를 붙입니다. */
function withPlayReferrer(url: string, slug: string) {
  const referrer = `utm_source=vivaspace&utm_medium=share&utm_campaign=${slug}`;
  return `${url}&referrer=${encodeURIComponent(referrer)}`;
}

const STORE_BUTTON =
  "inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-medium tracking-tight text-bg transition-opacity duration-200 hover:opacity-85";

export function shareMetadata({
  slug,
  title,
  description,
  image: customImage,
}: ShareProps): Metadata {
  const path = `/services/${slug}/share`;
  const image = customImage ?? serviceShareImage(getService(slug)!)!;
  return {
    /* 공유 카드 제목이 그대로 보이도록 " | VIVASPACE" 템플릿을 쓰지 않습니다. */
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: company.name,
      locale: "ko_KR",
      url: `${company.siteUrl}${path}`,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function ServiceShare({
  slug,
  title,
  description,
  image: customImage,
}: ShareProps) {
  const service = getService(slug)!;
  const image = customImage ?? serviceShareImage(service)!;
  const { appStore, googlePlay } = service.links;
  const pending = pendingPlatforms(service);

  return (
    <div
      data-product
      style={
        {
          "--pa-light": service.accent.light,
          "--pa-dark": service.accent.dark,
        } as CSSProperties
      }
    >
      <Container>
        <article className="flex flex-col items-center py-14 text-center sm:py-24">
          <div className="w-full overflow-hidden rounded-2xl border border-line">
            <Image
              src={image.url}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority
              sizes="(min-width: 768px) 48rem, 100vw"
              className="h-auto w-full"
            />
          </div>

          <h1 className="display mt-12 text-[clamp(1.75rem,5vw,2.75rem)] text-ink">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-lg leading-snug tracking-tight text-muted">
            {description}
          </p>

          {(appStore || googlePlay) && (
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {appStore && (
                <a
                  href={appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={STORE_BUTTON}
                >
                  App Store에서 다운로드
                  <span aria-hidden className="text-sm opacity-70">
                    ↗
                  </span>
                </a>
              )}
              {googlePlay && (
                <a
                  href={withPlayReferrer(googlePlay, service.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={STORE_BUTTON}
                >
                  Google Play에서 다운로드
                  <span aria-hidden className="text-sm opacity-70">
                    ↗
                  </span>
                </a>
              )}
            </div>
          )}

          {pending.length > 0 && (
            <p className="mt-4 text-sm text-faint">
              {pending.map((p) => platformLabel[p]).join(" · ")} 버전은 준비
              중입니다.
            </p>
          )}

          <div className="mt-16">
            <ArrowLink href={`/services/${service.slug}`}>
              {service.name} 자세히 보기
            </ArrowLink>
          </div>
        </article>
      </Container>
    </div>
  );
}
