# VIVASPACE

> Where ideas take shape. — 아이디어가 살아 숨 쉬는 공간

비바스페이스 공식 웹사이트. 사업자 실체 확인, 운영 서비스 허브,
Google Play / App Store 개발자 계정용 공식 웹사이트 역할을 합니다.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

## 실행

```bash
npm install
npm run dev
```

```bash
npm run build   # 프로덕션 빌드 (모든 페이지 정적 생성)
npm run typecheck
```

## 구조

```
app/
├── page.tsx                  홈 — Hero / Products / Process / About / Contact
├── services/[slug]/page.tsx  서비스 상세 (동적 라우트)
├── services/then/support/    Then 고객지원 (스토어 Support URL)
├── services/then/privacy/    Then 개인정보처리방침 (?lan=ko · ?lan=en)
├── services/jewel-tea-house/ 게임 개인정보처리방침 · 이용약관 (?lan=ko · ?lan=en)
├── contact/page.tsx          문의
├── privacy/page.tsx          개인정보처리방침
├── terms/page.tsx            이용약관
├── sitemap.ts · robots.ts    SEO
├── icon.tsx                  파비콘 (심볼 기반, 동적 생성)
└── apple-icon.tsx            iOS 홈 화면 아이콘 (동적 생성)

data/
├── company.ts                사업자 · 브랜드 정보 · 키워드 · Process 단계
└── services.ts               서비스 메타데이터 (단일 소스)

data/prose.ts                 긴 본문의 블록 타입 (방침 · 고객지원 공용)
data/legal/                   제품별 방침 · 약관 본문 (국문 · 영문)
data/support/then-support.ts  Then 고객지원 본문
lib/brand-image.ts            ImageResponse 용 심볼 · 브랜드 상수
lib/seo.ts                    공유 카드 이미지 (전 페이지 공용)
public/og.png                 OG · Twitter 카드 이미지
components/                   레이아웃 · UI 조각
public/symbol.webp            심볼 (웹 표시용)
public/symbol-512.png         심볼 (OG · apple-icon 용)
public/symbol-256.png         심볼 (파비콘 용)
```

홈의 카드, `/services/[slug]` 상세 페이지, `sitemap.xml`, JSON-LD가 모두
`data/services.ts` 하나에서 생성됩니다.

## 서비스 추가하기

`data/services.ts`의 `services` 배열에 항목을 하나 추가하면 끝입니다.
라우트, 홈 카드, 사이트맵, 구조화 데이터가 자동으로 따라옵니다.

```ts
{
  slug: "newapp",
  name: "새 서비스",
  wordmark: "NEWAPP",
  tagline: "한 줄 소개",
  summary: "홈 카드에 들어갈 설명",
  about: "상세 페이지 About 본문",
  features: [{ title: "...", description: "..." }],
  platforms: ["ios", "android"],   // "web" 도 가능
  status: "preparing",             // "live" | "beta" | "preparing"
  accent: { light: "#...", dark: "#..." },
  links: { appStore: "...", googlePlay: "...", website: "..." },
  contactEmail: "support@example.app",  // 생략하면 회사 대표 이메일 사용
  supportPath: "/services/newapp/support",   // 있으면 Contact 섹션에 링크가 붙습니다
  privacyPath: "/services/newapp/privacy",   // 있으면 Legal 섹션이 붙습니다
  termsPath: "/services/newapp/terms",       // 있으면 Legal 섹션에 함께 나옵니다
  screens: [{ src: "...", alt: "...", caption: "...", width: 780, height: 1688 }],
}
```

대표 이미지는 `public/`에 파일을 넣고 `image` 필드(`src` · `alt` · `width` ·
`height`)를 채우면 컬러 패널 대신 실제 이미지가 표시됩니다. 채우지 않으면
서비스 포인트 컬러로 만든 패널이 자리를 대신합니다.

`links`에 `appStore` · `googlePlay` · `website`를 넣으면 상세 페이지의
Available on 섹션에 버튼으로 나옵니다. 하나도 없으면 "출시 준비 중" 안내가
대신 표시됩니다.

## 공개 전에 채워야 할 값

`data/company.ts`

| 항목 | 현재 | 비고 |
| --- | --- | --- |
| `businessNumber` | `null` | 사업자등록 후 실제 번호 입력. `null`이면 푸터에서 자동으로 숨겨집니다. |
| `mailOrderNumber` | `null` | 통신판매업 신고 대상인 경우에만 입력 |
| `address` | `null` | 사업장 주소를 공개할 경우 입력 |
| `email` | `support@vivaspace.co.kr` | 도메인 메일 개설 후 수신 확인 |
| `ceo` | `오기쁨` | 개인정보처리방침의 개인정보 보호책임자 표기에만 사용 (푸터·구조화 데이터에는 노출하지 않음) |
| `siteUrl` | `https://vivaspace.co.kr` | 확정된 도메인 (canonical · OG · sitemap 기준값) |

`app/privacy/page.tsx`, `app/terms/page.tsx`의 `EFFECTIVE_DATE`도 실제
시행일로 맞춰주세요.

## 앱 설치 링크

공유 주소 `/then`과 `/jewel`은 각 앱의 `/services/{slug}/share`로 이동합니다.
공유 페이지와 서비스 상세 페이지는 `data/services.ts`의 스토어 주소를 함께 사용합니다.
공유 페이지는 Google Play 주소에 앱별 캠페인 정보를 추가합니다.
Jewel Tea House의 기존 주소 `/jewel-tea-house`도 유지합니다.
Android와 iOS 모두 설치할 수 있습니다. 공유 페이지의 대표 이미지와 OG 카드는
Google Play 제출용 `feature-graphic.png`를 사용합니다.

## SEO · 공유 카드

검색 결과와 공유 카드에 쓰이는 문구는 `data/company.ts`의 `seo` 한 곳에
있습니다. 본문 카피와 목적이 달라 따로 둡니다.

| 필드 | 쓰이는 곳 |
| --- | --- |
| `seo.title` · `seo.description` | `<title>` · `<meta name="description">` |
| `seo.shareTitle` · `seo.shareDescription` | Open Graph · Twitter 카드 |
| `seo.shareImageAlt` | 공유 이미지 대체 텍스트 |

하위 페이지 제목은 `%s | VIVASPACE` 형태로 자동 조합됩니다.

**공유 이미지는 `lib/seo.ts`의 `shareImage` 하나로 관리합니다.** 하위 페이지가
`openGraph`를 직접 정의하면 루트에서 상속한 이미지까지 통째로 덮어써지기
때문에, `openGraph`를 따로 정의하는 페이지는 이 상수를 반드시 함께 넣어야
합니다. 넣지 않으면 그 페이지만 공유 카드에 이미지가 빠집니다.

공유 이미지는 디자인된 `public/og.png`(1730 × 909)를 그대로 씁니다. 교체할
때는 `shareImage`의 `width` · `height`도 실제 파일 크기에 맞춰주세요. 선언값과
파일이 다르면 일부 크롤러가 카드를 잘못된 비율로 잡습니다.

## 제품별 고객지원 · 법적 고지

앱스토어 · Play 스토어 심사에 제출하는 주소입니다. 고객지원 페이지는 App Store
의 필수 Support URL, Google Play 의 권장 지원 웹사이트 자리에 들어갑니다.

| 제품 | 용도 | 경로 |
| --- | --- | --- |
| Then | 고객지원 | `/services/then/support` |
| Then | 개인정보처리방침 | `/services/then/privacy` (국문) · `?lan=en` (영문) |
| Jewel Tea House | 개인정보처리방침 | `/services/jewel-tea-house/privacy` (국문) · `?lan=en` (영문) |
| Jewel Tea House | 이용약관 | `/services/jewel-tea-house/terms` (국문) · `?lan=en` (영문) |

방침 본문은 `data/legal/`에 국문 · 영문을 나란히 두고, 쿼리(`?lan=`)로
전환합니다. 레이아웃 · 언어 전환 · 메타데이터는 `components/PolicyPage.tsx`
하나가 맡고, 라우트 파일은 문서와 경로만 넘깁니다. 쿼리를 읽으므로 이 라우트들만 정적 생성이 아니라 요청 시 서버
렌더입니다. `lan` 값이 없거나 알 수 없는 값이면 국문으로 떨어집니다.
고객지원 본문은 `data/support/`에 있고 국문 한 가지라 정적으로 생성됩니다.

두 본문 모두 `data/prose.ts`의 블록(`p` · `ul` · `ol`)으로 씁니다. 백틱으로
감싼 부분(`` `없음` ``)은 앱 안의 UI 값으로, 그대로 적힌 이메일 주소는
`mailto` 링크로, https 주소는 외부 링크로 자동 렌더됩니다. 렌더는 `components/ProseBlocks.tsx` 하나가
맡습니다.

고객지원 페이지의 자주 묻는 질문은 `FAQPage` 구조화 데이터로도 함께 나갑니다.
질문을 고치면 검색 결과에 노출되는 내용도 같이 바뀝니다.

`data/services.ts`의 `supportPath` · `privacyPath`를 채우면 해당 서비스 상세
페이지의 Contact · Legal 섹션에 링크가 자동으로 붙습니다. 비워두면 링크와
섹션이 나오지 않습니다.

정적 세그먼트(`services/then/`)와 동적 세그먼트(`services/[slug]`)는 공존합니다.
`/services/then` 은 계속 `[slug]` 로 프리렌더되고, `/services/then/support` ·
`/services/then/privacy` 만 별도 라우트입니다.

## 브랜드

| 항목 | 값 |
| --- | --- |
| Brand idea | 아이디어가 살아 숨 쉬는 공간 |
| Essence | Structured Imagination |
| Primary slogan | Where ideas take shape. |
| Secondary message | Structure ideas. Make them real. |
| Keywords | Alive · Structured · Tangible · Independent |

슬로건 · 키워드 · Process 단계는 모두 `data/company.ts` 한 곳에 있습니다.

## 디자인

컨셉은 **Structured outside, alive inside** 입니다.
레이아웃과 타이포는 차갑고 구조적으로, 생명력은 심볼 하나가 담당합니다.

### 컬러

Neutral 85 / Brand 15. 토큰은 `app/globals.css` 상단 한 곳에 모여 있고
모든 페이지가 이 값을 씁니다. `prefers-color-scheme` 에 따라 다크 팔레트로
전환됩니다.

| 토큰 | 라이트 | 용도 |
| --- | --- | --- |
| `--bg` | `#FFFFFF` | 순백 |
| `--ink` | `#171719` | Near Black |
| `--pink-50` | `#FFF8FA` | 넓은 면 · **hover 배경** (`--surface`) |
| `--pink-100` | `#FFDBE6` | 기본 선 (`--line`) |
| `--pink-200` | `#FFBACF` | 강한 선 · 테두리 (`--line-strong`) |
| `--viva` | `#FF2E6E` | Viva Red — **면 · 그라디언트 전용** |
| `--coral` · `--pale` | `#FF6B6D` · `#FFBFA3` | 보조 · 넓은 면적 |
| `--accent` | `#C50F55` | **텍스트 · 링크 전용** |

면과 선에는 회색을 쓰지 않습니다. 브랜드 색조를 옅게 깐 핑크 tint 스케일이
그 자리를 대신합니다. 선(`--pink-100` · `--pink-200`)은 기존 웜 그레이와
**같은 밝기**로 맞춰 색조만 옮겼고(흰 배경 대비 1.27 · 1.59), 넓은 면에
깔리는 `--pink-50` 은 순백 위에서 과하지 않도록 그 절반 세기(대비 1.05)로
낮췄습니다. 다크 모드도 같은 이름 · 같은 역할이며, 밝기는 그대로 두고
색조만 브랜드 쪽으로 옮긴 값을 씁니다.

섹션 배경과 hover 배경은 **같은 토큰**(`--pink-50`)을 씁니다.

`--surface` · `--line` · `--line-strong` 은 이 스케일을 가리키는 별칭입니다.
컴포넌트는 별칭만 쓰고, 값을 바꿀 때는 `--pink-*` 세 줄만 고치면 됩니다.

브랜드 컬러는 "칠하는 색"과 "읽는 색"을 나눠 씁니다.
`--viva` 를 그대로 본문 글자색으로 쓰면 흰 배경에서 대비가 3.6:1 로
WCAG AA(4.5:1)에 못 미칩니다. 그래서 텍스트에는 `--accent`(5.9:1)를 쓰고,
브랜드 인상은 심볼과 그라디언트가 책임집니다. 다크 모드에서는 반대로
밝은 쪽(`#FF6B8E`, 7.2:1)이 읽히는 색입니다.

서비스마다 개별 포인트 컬러(`accent`)를 그대로 유지합니다. 비바스페이스
사이트 안이라고 해서 모든 제품을 Red Pink 로 통일하지 않습니다. 인라인 CSS
변수(`--pa-light` / `--pa-dark`)로 전달되어 해당 서비스 영역에서만 적용됩니다.

### 타이포그래피

라틴 · 숫자는 **Geist**, 한글은 **Pretendard** 가 받습니다. 폴백 체인
(`--font-sans`)이 글자별로 알아서 갈라주므로 언어별 클래스가 필요 없습니다.
수치 · 라벨은 **Geist Mono**(`.meta`).

두 폰트 모두 CDN 으로 불러옵니다 (`app/layout.tsx` 상단 상수).
버전을 고정해 두었으니 올릴 때 그 상수만 바꾸면 됩니다.

유틸리티: `.display`(짧고 큰 헤드라인) · `.eyebrow`(섹션 라벨) ·
`.meta`(모노 수치).

### 모션

살아 움직이는 요소는 **홈 히어로의 심볼 하나뿐**입니다. 심볼은 ±6px 상하
부유(`.symbol-alive`, 9초), glow 는 opacity 만 아주 느리게 변합니다
(`.symbol-glow`, 18초). 회전 · 확대는 쓰지 않습니다. construction line 은
진입 시 1회 draw 후 정지합니다. 나머지 UI 는 정적입니다.

`prefers-reduced-motion` 에서는 히어로 애니메이션을 전부 끄고 최종 상태를
바로 표시합니다. **애니메이션을 모두 꺼도 히어로가 완성된 화면으로
성립해야 합니다.**

`<Symbol alive />` 와 `<SymbolGlow />` 는 히어로 전용입니다. 다른 곳에서
쓰면 "한 곳만 움직인다"는 규칙이 깨집니다.

### 히어로 glow

`--symbol-glow` 는 심볼에서 번져 나오는 빛입니다. 감쇠 곡선은 시안을 실측해
맞췄습니다 — 심볼 반지름의 1.2배에서 alpha 0.15, 3배에서 0.

`radial-gradient(circle …)` 는 크기를 생략하면 기본값이 `farthest-corner`
라서 상자 대각선(반지름 × 1.41)이 100% 가 됩니다. stop 퍼센트를 상자 반지름
기준으로 읽으려면 **`closest-side` 를 반드시 명시**해야 합니다.

### 심볼 에셋

`public/symbol.*` 는 원본 로고 PNG 에서 만들었습니다. 알파값 1짜리 유령
픽셀을 제거하고, 콘텐츠 경계로 크롭한 뒤, 8% 여백을 둔 정사각 캔버스에
중앙 정렬했습니다. 로고를 교체할 때도 같은 규격을 지켜야 헤더 · 파비콘 ·
OG 이미지의 정렬이 어긋나지 않습니다.
