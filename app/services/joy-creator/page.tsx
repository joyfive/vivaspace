import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";

const title = "VIVASPACE Creator Studio";
const description =
  "준비한 콘텐츠를 채널에 예약 게시하는 도구입니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/joy-creator" },
};

export default function CreatorStudioPage() {
  return (
    <>
      <PageHeader eyebrow="joy-creator" title={title} description={description} />
      <Container wide>
        <div className="legal-prose max-w-[46rem] pb-24 pt-14 sm:pb-32">
          <h2>게시 예약 방법</h2>
          <p>
            검수한 영상과 표지, 제목과 설명을 등록하세요. 채널과 시간을 고르면
            예약한 시간에 콘텐츠가 게시됩니다.
          </p>
          <h2>이용 범위</h2>
          <p>VIVASPACE가 직접 운영하는 채널에서 사용하는 도구입니다.</p>
          <p>
            YouTube 연결을 준비 중입니다. 연결이 완료되면 YouTube Data API를
            사용해 연결된 채널을 확인하고, 영상을 올려 예약한 시간에 공개합니다.
          </p>
          <h2>문의 및 정책</h2>
          <p>
            <a href={`mailto:${company.email}`}>이메일로 문의하기</a>
          </p>
          <ul>
            <li><Link href="/services/joy-creator/privacy">개인정보처리방침</Link></li>
            <li><Link href="/services/joy-creator/terms">이용약관</Link></li>
          </ul>
        </div>
      </Container>
    </>
  );
}
