/**
 * 운영 중인 서비스 목록.
 * 서비스를 추가하려면 아래 배열에 항목 하나를 더하면 됩니다.
 * 홈의 카드, /services/[slug] 상세 페이지, sitemap 이 모두 이 파일에서 생성됩니다.
 */

export type ServiceStatus = "live" | "beta" | "preparing";

export type Platform = "ios" | "android" | "web" | "api";

export type Service = {
  slug: string;
  /** 표기용 이름 (한글 서비스는 한글 우선) */
  name: string;
  /** 라틴 표기 — 상세 페이지 상단의 대문자 로고 자리 */
  wordmark: string;
  /** 한 줄 소개 */
  tagline: string;
  /** 홈 카드 본문 */
  summary: string;
  /** 상세 페이지 About 본문 */
  about: string;
  features: { title: string; description: string }[];
  platforms: Platform[];
  /** 구조화 데이터의 앱 분류. 생략하면 UtilitiesApplication 입니다. */
  category?: "UtilitiesApplication" | "GameApplication";
  /** 서비스 전체 상태 — 한 플랫폼이라도 출시되면 live 입니다. */
  status: ServiceStatus;
  /** 플랫폼마다 출시 시점이 다를 때, status 와 다른 플랫폼만 적습니다. */
  platformStatus?: Partial<Record<Platform, ServiceStatus>>;
  /** 브랜드 포인트 컬러 (light / dark) */
  accent: { light: string; dark: string };
  links: {
    appStore?: string;
    googlePlay?: string;
    website?: string;
  };
  /**
   * 대표 이미지 — public/ 기준 경로. 없으면 컬러 패널로 대체됩니다.
   * 공유 카드(OG) 이미지로도 그대로 쓰이니, 카톡이 읽을 수 있는 png/jpg 로
   * 1200×630 비율에 맞춰 넣어주세요.
   */
  image?: { src: string; alt: string; width: number; height: number };
  /** 실제 앱 화면 — 있으면 상세 페이지에 Screens 섹션이 붙습니다. 세로 캡처 기준입니다. */
  screens?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  /** 카톡 · SNS 에 뿌리는 공유 랜딩 경로. 스토어 링크 대신 이 주소를 공유합니다. */
  sharePath?: string;
  /** 서비스 전용 문의 이메일. 없으면 회사 대표 이메일을 사용합니다. */
  contactEmail?: string;
  /** 제품 전용 개인정보처리방침 경로. 있으면 상세 페이지에 Legal 섹션이 붙습니다. */
  privacyPath?: string;
  /** 제품 전용 이용약관 경로. privacyPath 와 함께 Legal 섹션에 나옵니다. */
  termsPath?: string;
  /** 제품 전용 고객지원 경로. 스토어의 Support URL 로 제출하는 주소입니다. */
  supportPath?: string;
};

export type HomeProduct = Pick<
  Service,
  | "slug"
  | "name"
  | "wordmark"
  | "summary"
  | "platforms"
  | "platformStatus"
  | "status"
  | "accent"
  | "image"
>;

export const services: Service[] = [
  {
    slug: "bookggom",
    name: "책꼼",
    wordmark: "BOOKGGOM",
    tagline: "병렬 독서를 위한 독서 기록 앱",
    summary: "여러 권을 동시에 읽는 사람을 위한 병렬 독서 기록 앱",
    about:
      "여러 권의 책을 종이책, 전자책, 오디오북 등 다양한 매체로 동시에 읽는 독자를 위한 기록 서비스입니다. 지금 어디까지 읽었는지, 어떤 책이 멈춰 있는지를 한 화면에서 확인할 수 있습니다.",
    features: [
      {
        title: "여러 권의 진행 상태 관리",
        description:
          "동시에 읽는 책들의 진행률과 최근 기록을 한눈에 확인합니다.",
      },
      {
        title: "종이책 · 전자책 · 오디오북 기록",
        description:
          "매체가 달라도 페이지, 퍼센트, 재생 시간으로 각각 기록합니다.",
      },
      {
        title: "독서 환경별 기록",
        description:
          "언제 어디서 읽었는지를 함께 남겨 나의 독서 패턴을 확인합니다.",
      },
      {
        title: "독서 히스토리",
        description:
          "완독한 책과 지나온 기록이 쌓여 나만의 독서 연표가 됩니다.",
      },
    ],
    platforms: ["ios", "android"],
    status: "preparing",
    accent: { light: "#B4462B", dark: "#F08A66" },
    links: {},
  },
  {
    slug: "then",
    name: "Then",
    wordmark: "THEN",
    tagline: "마지막으로 했던 날과 흐른 시간을 기록하는 앱",
    summary: "계획하지 않고 했던 날만 남기는 일상 기록 앱",
    about:
      "\u201c침구를 언제 세탁했더라?\u201d, \u201c머리 자른 지 얼마나 됐지?\u201d 같은 물음을 위한 앱입니다. 할 일을 계획하거나 습관을 평가하지 않고, 기억하고 싶은 것을 적어 실제로 했던 날짜만 남깁니다. 모든 기록은 기기 안에만 저장되며 네트워크 없이 동작합니다.",
    features: [
      {
        title: "했던 날짜만 기록",
        description:
          "계획도 목표도 없이 실제로 했던 날만 남깁니다. 오늘 했다면 한 번 눌러 기록합니다.",
      },
      {
        title: "흐른 시간 한눈에",
        description:
          "마지막 기록으로부터 얼마나 지났는지 목록에서 바로 확인합니다.",
      },
      {
        title: "시간축과 공유 카드",
        description:
          "지나온 날짜를 손으로 그린 듯한 시간축에서 돌아보고, 한 장의 카드로 만들어 공유합니다.",
      },
      {
        title: "로그인 없이, 오프라인으로",
        description:
          "계정도 광고도 없습니다. 기록과 반복 알림은 내 기기에만 저장됩니다.",
      },
    ],
    platforms: ["android", "ios"],
    status: "live",
    accent: { light: "#9A7B1F", dark: "#D9BC63" },
    links: {
      appStore:
        "https://apps.apple.com/kr/app/then-%EC%96%B8%EC%A0%9C-%ED%96%88%EB%8D%94%EB%9D%BC/id6827160726",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.vivaspace.then",
    },
    image: {
      src: "/images/products/then/then.png",
      alt: "Then — 계획 말고, 했던 날만. 마지막으로 한 날만 가볍게 기록하는 앱",
      width: 1200,
      height: 630,
    },
    sharePath: "/services/then/share",
    privacyPath: "/services/then/privacy",
    supportPath: "/services/then/support",
    contactEmail: "then@vivaspace.co.kr",
  },
  {
    slug: "jewel-tea-house",
    name: "Jewel Tea House",
    wordmark: "JEWEL TEA HOUSE",
    tagline: "보석을 옮겨 그림을 완성하고 티룸을 꾸미는 퍼즐 게임",
    summary: "보석으로 그림을 완성하고 나만의 티룸을 꾸미는 색 정렬 퍼즐 게임",
    about:
      "흩어진 보석을 같은 색 자리로 옮겨 찻잔, 디저트, 꽃 같은 그림을 완성하는 퍼즐 게임입니다. 그림을 완성할 때마다 소품을 받아 나만의 티룸을 꾸밀 수 있습니다. 시간제한이 없어 원하는 속도로 즐길 수 있습니다.",
    features: [
      {
        title: "보석으로 완성하는 그림 500개",
        description:
          "보석을 트레이에 잠시 옮겨 두고 제자리를 찾아 주세요. 스테이지마다 새로운 그림이 완성됩니다.",
      },
      {
        title: "나만의 티룸 꾸미기",
        description:
          "모은 소품을 테이블, 창가, 찬장에 놓고 완성한 티룸을 사진으로 남깁니다.",
      },
      {
        title: "매일 만나는 오늘의 도안",
        description:
          "하루 한 판, 그날의 그림을 완성하며 연속 기록을 이어 갑니다.",
      },
      {
        title: "가입 없이, 오프라인으로",
        description:
          "비바스페이스 회원가입 없이 바로 시작합니다. 게임 계정을 연결하면 기록을 백업할 수 있습니다.",
      },
    ],
    platforms: ["android", "ios"],
    category: "GameApplication",
    status: "live",
    accent: { light: "#B4524A", dark: "#F0A08F" },
    links: {
      appStore:
        "https://apps.apple.com/kr/app/jewel-tea-house-%EB%B3%B4%EC%84%9D-%ED%8D%BC%EC%A6%90/id6837997051",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.vivaspace.jeweltea",
    },
    image: {
      src: "/images/products/jewel-tea-house/jewel-tea-house.jpg",
      alt: "Jewel Tea House — 보석을 옮겨 그림을 완성하고 나만의 티룸을 꾸며요",
      width: 2400,
      height: 1260,
    },
    sharePath: "/services/jewel-tea-house/share",
    screens: [
      {
        src: "/images/products/jewel-tea-house/play/1-play.png",
        alt: "분홍색 찻잔 도안에 같은 색 보석을 옮기는 화면",
        caption: "보석 맞추기",
        width: 1080,
        height: 1920,
      },
      {
        src: "/images/products/jewel-tea-house/play/2-complete.png",
        alt: "프라이팬 그림을 완성하고 6일 연속 달성 보상을 받은 화면",
        caption: "그림 완성",
        width: 1080,
        height: 1920,
      },
      {
        src: "/images/products/jewel-tea-house/play/3-window.png",
        alt: "꽃병과 찻잔으로 꾸민 티룸 창가",
        caption: "티룸 창가",
        width: 1080,
        height: 1920,
      },
      {
        src: "/images/products/jewel-tea-house/play/4-cabinet.png",
        alt: "찻잔과 디저트 소품을 진열한 찬장",
        caption: "소품 모으기",
        width: 1080,
        height: 1920,
      },
      {
        src: "/images/products/jewel-tea-house/play/5-decorate.png",
        alt: "소품 목록에서 장식을 골라 찬장에 배치하는 화면",
        caption: "찬장 꾸미기",
        width: 1080,
        height: 1920,
      },
      {
        src: "/images/products/jewel-tea-house/play/6-daily.png",
        alt: "오늘의 도안에서 5일 연속 달성과 다음 보상을 확인하는 화면",
        caption: "오늘의 도안",
        width: 1080,
        height: 1920,
      },
    ],
    privacyPath: "/services/jewel-tea-house/privacy",
    termsPath: "/services/jewel-tea-house/terms",
  },
  {
    slug: "cinegauge",
    name: "CineGauge",
    wordmark: "CINEGAUGE",
    tagline: "영화 흥행 데이터를 한눈에 보는 박스오피스 서비스",
    summary: "영화 흥행 데이터를 한눈에 보는 박스오피스 데이터 서비스",
    about:
      "일별 · 누적 관객 수와 순위 변동을 정리해 보여주는 박스오피스 데이터 서비스입니다. 숫자를 찾아다니지 않아도 지금 어떤 영화가 어떻게 움직이고 있는지 파악할 수 있습니다.",
    features: [
      {
        title: "일별 박스오피스",
        description: "매일 갱신되는 관객 수와 순위를 정리해 보여줍니다.",
      },
      {
        title: "누적 흥행 추이",
        description: "개봉 이후의 흐름을 그래프로 따라갈 수 있습니다.",
      },
      {
        title: "작품 비교",
        description: "여러 작품의 성적을 같은 기준 위에 놓고 비교합니다.",
      },
      {
        title: "관심 작품 추적",
        description: "지켜보고 있는 작품의 변화를 이어서 확인합니다.",
      },
    ],
    platforms: ["web"],
    status: "preparing",
    accent: { light: "#1F5FBF", dark: "#79A9F0" },
    links: {},
  },
  {
    slug: "kitfolio",
    name: "Kitfolio",
    wordmark: "KITFOLIO",
    tagline: "일상과 업무에 필요한 웹 기반 유틸리티 모음",
    summary: "일상과 업무에 필요한 웹 기반 유틸리티 모음",
    about:
      "설치 없이 브라우저에서 바로 쓰는 작은 도구들을 한곳에 모았습니다. 자주 필요하지만 매번 검색하게 되는 변환 · 계산 · 정리 도구를 일관된 형태로 제공합니다.",
    features: [
      {
        title: "설치 없이 바로 사용",
        description: "브라우저만 있으면 어떤 기기에서든 동일하게 동작합니다.",
      },
      {
        title: "자주 쓰는 도구 모음",
        description:
          "변환, 계산, 정리 등 반복되는 작업을 위한 도구를 제공합니다.",
      },
      {
        title: "일관된 사용 방식",
        description:
          "도구가 늘어나도 조작 방식은 같아서 새로 배울 것이 없습니다.",
      },
      {
        title: "가벼운 동작",
        description: "가능한 작업은 브라우저 안에서 처리해 빠르게 끝냅니다.",
      },
    ],
    platforms: ["web"],
    status: "live",
    /* 제품이 실제로 쓰는 파랑입니다. 카드 비주얼 안의 UI 와 같은 색이어야
       비바스페이스의 Red Pink 와 부딪히지 않고 제품 색으로 읽힙니다. */
    accent: { light: "#2D5DC8", dark: "#6486EF" },
    links: { website: "https://kitfolio.app" },
    contactEmail: "support@kitfolio.app",
  },
];

const creatorStudio: HomeProduct = {
  slug: "joy-creator",
  name: "Creator Studio",
  wordmark: "JOY-CREATOR",
  summary: "준비한 콘텐츠를 채널에 예약 게시하는 도구입니다.",
  platforms: ["api"],
  status: "preparing",
  accent: { light: "#236650", dark: "#83C7AE" },
};

export const homeProducts = services.map((service) =>
  service.slug === "cinegauge" ? creatorStudio : service,
);

/** 서비스의 공유 카드 이미지 = 대표 이미지. 없으면 undefined — 호출부가 회사 이미지로 대체합니다. */
export function serviceShareImage(service: Service) {
  if (!service.image) return undefined;
  const { src, width, height, alt } = service.image;
  return { url: src, width, height, alt };
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const statusLabel: Record<ServiceStatus, string> = {
  live: "서비스 중",
  beta: "베타",
  preparing: "준비 중",
};

export const platformLabel: Record<Platform, string> = {
  ios: "iOS",
  android: "Android",
  web: "Web",
  api: "API",
};

/** 카드 · 상세 상단의 플랫폼 표기. 출시 시점이 다른 플랫폼에는 상태를 붙입니다. */
export function platformsText(
  service: Pick<Service, "platforms" | "platformStatus" | "status">,
): string {
  return service.platforms
    .map((platform) => {
      const status = service.platformStatus?.[platform];
      return status && status !== service.status
        ? `${platformLabel[platform]} ${statusLabel[status]}`
        : platformLabel[platform];
    })
    .join(" / ");
}

/** 아직 출시되지 않은 플랫폼 — 스토어 링크 아래 안내 문구에 씁니다. */
export function pendingPlatforms(service: Service): Platform[] {
  return service.platforms.filter(
    (platform) => service.platformStatus?.[platform] === "preparing",
  );
}
