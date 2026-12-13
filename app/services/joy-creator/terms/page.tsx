import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "VIVASPACE Creator Studio 이용약관",
  alternates: { canonical: "/services/joy-creator/terms" },
};

export default function CreatorStudioTermsPage() {
  return (
    <>
      <PageHeader eyebrow="VIVASPACE Creator Studio" title="이용약관" />
      <Container wide>
        <div className="legal-prose max-w-[46rem] pb-24 pt-14 sm:pb-32">
          <h2>이용 범위</h2>
          <p>
            VIVASPACE Creator Studio는 비바스페이스가 운영하는 채널의 콘텐츠
            등록 및 예약 게시에 사용하는 도구입니다.
          </p>
          <h2>YouTube 연동</h2>
          <p>
            이 도구를 이용하면{" "}
            <a href="https://www.youtube.com/t/terms">YouTube 서비스 약관</a>이
            적용되는 데 동의하게 됩니다. 게시할 권리가 있는 콘텐츠만 등록해 주세요.
          </p>
          <h2>개인정보 및 문의</h2>
          <p>
            도구가 사용하는 데이터와 접근 권한을 철회하는 방법은{" "}
            <Link href="/services/joy-creator/privacy">개인정보처리방침</Link>에서
            확인할 수 있습니다.
          </p>
          <p><a href={`mailto:${company.email}`}>이메일로 문의하기</a></p>
        </div>
      </Container>
    </>
  );
}
