import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "VIVASPACE Creator Studio 개인정보처리방침",
  alternates: { canonical: "/services/joy-creator/privacy" },
};

export default function CreatorStudioPrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="VIVASPACE Creator Studio"
        title="개인정보처리방침"
      />
      <Container wide>
        <div className="legal-prose max-w-[46rem] pb-24 pt-14 sm:pb-32">
          <h2>적용 범위</h2>
          <p>
            이 방침은 VIVASPACE Creator Studio에 적용됩니다. 이 도구는 비바스페이스가
            직접 운영하는 채널의 게시를 예약합니다. YouTube에 연결할 때 YouTube API 서비스를 사용합니다.
          </p>
          <h2>YouTube 연결 시 사용하는 정보</h2>
          <ul>
            <li>채널 ID로 연결한 채널과 게시할 채널이 같은지 확인합니다.</li>
            <li>영상, 표지, 제목, 설명과 게시 시간을 YouTube에 보내 게시를 예약합니다.</li>
            <li>YouTube가 제공하는 영상 ID와 처리 상태로 게시 결과를 확인합니다.</li>
            <li>Google이 발급한 인증 정보(OAuth 토큰)로 승인된 작업을 실행합니다.</li>
          </ul>
          <p>
            Google이 직접 처리하는 데이터에는{" "}
            <a href="https://policies.google.com/privacy">Google 개인정보처리방침</a>이
            적용됩니다.
          </p>
          <h2>YouTube 접근 권한 철회</h2>
          <p>
            Google 계정의 연결 관리에서 VIVASPACE Creator Studio를 선택해
            접근 권한을 철회할 수 있습니다.
          </p>
          <p>
            <a href="https://security.google.com/settings/security/permissions">
              Google 계정 연결 관리 열기
            </a>
          </p>
          <h2>데이터 삭제 요청 및 문의</h2>
          <p>
            도구에 저장된 데이터의 삭제를 요청하거나 개인정보 처리에 관해
            문의하려면 <a href={`mailto:${company.email}`}>{company.email}</a>로
            이메일을 보내 주세요.
          </p>
        </div>
      </Container>
    </>
  );
}
