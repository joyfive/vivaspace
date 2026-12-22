/**
 * Jewel Tea House 개인정보처리방침 (국문 · 영문).
 *
 * 앱에 SDK 나 수집 항목이 늘면 국문 · 영문을 함께 고치고 시행일을 갱신하세요.
 * 본문 블록의 표기 규칙은 data/prose.ts 에 있습니다.
 */

import { company } from "@/data/company";
import type { Locale, PolicyDocument } from "@/data/legal/types";

export const jewelTeaHousePrivacy: Record<Locale, PolicyDocument> = {
  ko: {
    title: "Jewel Tea House 개인정보처리방침",
    tabLabel: "국문",
    description:
      "보석 퍼즐 게임 Jewel Tea House가 기기에 저장하는 정보, 분석 · 광고 · 오류 수집에 쓰는 정보, 삭제 방법을 안내합니다.",
    effectiveLabel: "시행일",
    effectiveDate: "2026년 12월 23일",
    intro:
      "비바스페이스(이하 “운영자”)는 모바일 게임 Jewel Tea House(이하 “앱”) 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령을 지킵니다. 이 방침은 앱이 어떤 정보를 왜 처리하는지, 어떻게 지울 수 있는지 설명합니다.",
    sections: [
      {
        heading: "1. 한눈에 보기",
        blocks: [
          {
            type: "ul",
            items: [
              "비바스페이스 계정이 없으며 이름, 이메일, 전화번호를 입력받지 않습니다.",
              "게임 기록은 기기에 저장되고, 게임 계정을 연결하면 이용자의 Google 또는 Apple 계정에 백업됩니다. 운영자 서버로는 전송되지 않습니다.",
              "게임 개선, 오류 확인, 광고 표시를 위해 Google의 서비스를 사용하며, 이 과정에서 기기 정보와 이용 기록이 Google로 전송됩니다.",
              "인앱 결제가 없어 결제 정보를 처리하지 않습니다.",
            ],
          },
        ],
      },
      {
        heading: "2. 기기에 저장하는 정보",
        blocks: [
          {
            type: "p",
            text: "다음 정보는 게임을 이어서 하고 설정을 유지하기 위해 기기 안에 저장됩니다.",
          },
          {
            type: "ul",
            items: [
              "스테이지 진행 상황과 완성한 도안",
              "‘오늘의 도안’ 기록: 진행 중인 판, 마지막 완료 날짜, 연속 일수, 스탬프, 이용권",
              "모은 소품, 티룸 배치, 즐겨찾기",
              "언어, 음악, 효과음, 진동 설정",
              "게임 계정을 연결한 경우, 계정이 바뀌었는지 확인하기 위한 게임 계정 식별값",
            ],
          },
        ],
      },
      {
        heading: "3. 게임 계정 연결과 클라우드 백업",
        blocks: [
          {
            type: "p",
            text: "Android에서는 Google Play 게임즈, iOS에서는 Game Center와 iCloud로 게임 기록을 백업하고 복원합니다. 이때 진행 기록, ‘오늘의 도안’ 기록, 소품과 티룸 배치, 저장 시각이 이용자 본인의 Google 또는 Apple 계정에 저장됩니다.",
          },
          {
            type: "p",
            text: "운영자는 이 백업을 별도 서버에 복사하지 않습니다. 계정을 연결하지 않아도 게임을 할 수 있으며, 이 경우 기록은 기기에만 남습니다.",
          },
        ],
      },
      {
        heading: "4. 자동으로 수집하는 정보",
        blocks: [
          {
            type: "p",
            text: "앱을 이용하면 아래 정보가 자동으로 생성되어 Google로 전송됩니다.",
          },
          {
            type: "ul",
            items: [
              "이용 분석(Google Analytics for Firebase): 스테이지와 ‘오늘의 도안’의 시작과 종료, 판 번호, 이동 수, 플레이 시간, 튜토리얼 단계, 안내 표시 횟수, 전면 광고 표시 여부와 보상 광고 결과, 소품 획득과 배치, 스탬프 카드 열람, 연속 일수, 스탬프와 이용권의 수, 이용권 사용, 앱 실행과 이용 시간, 기기 기종, 운영체제, 대략적인 지역, 앱 설치별 식별값. 게임 개선에 사용합니다. 광고 식별자는 이 분석에 수집하지 않도록 설정했습니다.",
              "오류 확인(Firebase Crashlytics): 오류 내용과 발생 시점의 앱 상태, 기기 기종, 운영체제 버전, 앱 설치별 식별값. 앱이 멈추는 문제를 찾아 고치는 데 사용합니다.",
              "광고(Google AdMob): IP 주소와 이를 통해 추정한 대략적인 위치, 광고 식별자 등 기기 식별자, 광고 조회와 누르기 같은 상호작용, 앱 성능과 진단 정보. 광고 표시, 광고 성과 측정, 부정 이용 방지에 사용합니다.",
            ],
          },
          {
            type: "p",
            text: "운영자는 이 정보를 이름이나 연락처와 연결하지 않으며, 오류 기록에 이용자 ID를 따로 넣지 않습니다. 정확한 위치, 연락처, 마이크, 사진 보관함에는 접근하지 않습니다.",
          },
        ],
      },
      {
        heading: "5. 광고",
        blocks: [
          {
            type: "p",
            text: "앱은 배너, 전면, 보상형 광고를 표시합니다. 광고는 이용자의 관심사에 맞추지 않는 비개인화 광고로 요청합니다. 비개인화 광고도 빈도 제한, 집계 보고, 부정 이용 방지를 위해 기기 식별자를 사용할 수 있습니다.",
          },
          {
            type: "p",
            text: "유럽 경제 지역, 영국 등 동의가 필요한 지역에서는 광고를 요청하기 전에 Google의 동의 화면을 표시합니다. 해당 지역의 이용자는 앱 설정의 `광고 개인정보 설정`에서 선택을 바꿀 수 있습니다.",
          },
          {
            type: "p",
            text: "기기 설정에서 광고 식별자를 삭제하거나 앱의 추적을 제한할 수도 있습니다.",
          },
        ],
      },
      {
        heading: "6. 정보 처리의 근거",
        blocks: [
          {
            type: "p",
            text: "게임 기록의 저장과 백업은 이용자가 요청한 게임 기능을 제공하기 위해 처리합니다.",
          },
          {
            type: "p",
            text: "이용 분석은 게임을 개선하려는 정당한 이익에 근거합니다. 다만 유럽 경제 지역, 영국 등 동의가 필요한 지역에서는 이용자가 동의 화면에서 관련 항목에 동의한 경우에만 분석을 시작합니다. 동의하기 전의 게임 이용 기록은 Google로 보내지 않고, 거부하면 버립니다. `광고 개인정보 설정`에서 동의를 철회하면 그때부터 분석을 중단하며, 이미 전송된 기록은 8번 항목의 보유 기간까지 남습니다. 이러한 지역에서는 광고도 이용자의 동의에 근거해 처리합니다.",
          },
          {
            type: "p",
            text: "오류 확인은 앱을 안정적으로 운영하려는 정당한 이익에 근거하며, 분석 동의와 관계없이 앱을 시작할 때부터 동작합니다.",
          },
        ],
      },
      {
        heading: "7. Google로의 정보 이전",
        blocks: [
          {
            type: "p",
            text: "운영자는 분석과 오류 확인 업무를 Google에 맡기고 있습니다. 광고에서는 Google이 자체 정책에 따라 정보를 직접 처리하기도 합니다. 이에 따라 정보가 국외로 이전됩니다.",
          },
          {
            type: "ul",
            items: [
              "이전받는 자: Google LLC (1600 Amphitheatre Parkway, Mountain View, CA 94043, USA)",
              "이전 국가: 미국 및 Google과 그 수탁자가 시설을 운영하는 국가",
              "이전 항목: 위 4번 항목에 적은 정보",
              "이전 시기와 방법: 앱을 이용할 때 암호화된 네트워크로 전송",
              "이용 목적: 이용 분석, 오류 확인, 광고 표시와 측정, 부정 이용 방지",
              "보유 기간: 아래 8번 항목에 적은 기간",
            ],
          },
          {
            type: "p",
            text: "이전을 원하지 않으면 앱을 삭제해 이용을 중단할 수 있습니다. 이전을 거부하면 이 서비스를 포함한 앱을 이용할 수 없습니다.",
          },
          {
            type: "p",
            text: "Google이 정보를 사용하는 방식은 https://policies.google.com/technologies/partner-sites 에서, Google 개인정보처리방침은 https://policies.google.com/privacy 에서 확인할 수 있습니다.",
          },
          {
            type: "p",
            text: "운영자는 이용자의 개인정보를 판매하지 않습니다. 법령에 따른 의무가 있는 경우를 제외하고 위에 적은 곳 외의 제3자에게 제공하지 않습니다.",
          },
        ],
      },
      {
        heading: "8. 보유 기간",
        blocks: [
          {
            type: "ul",
            items: [
              "기기에 저장한 게임 기록: 이용자가 앱 데이터를 지우거나 앱을 삭제할 때까지",
              "클라우드 백업: 이용자가 Google 또는 Apple 계정에서 삭제할 때까지",
              "이용 분석 기록: 수집한 날부터 최대 14개월. 개인을 알아볼 수 없는 통계는 더 오래 보관할 수 있습니다.",
              "오류 기록: 90일이 지나면 Google이 삭제 절차를 시작합니다.",
              "광고 관련 정보: Google의 개인정보처리방침에서 정한 기간",
              "문의 이메일: 처리를 마친 뒤 3년",
            ],
          },
        ],
      },
      {
        heading: "9. 삭제 방법과 이용자의 권리",
        blocks: [
          {
            type: "p",
            text: "앱을 삭제하면 기기에 저장된 게임 기록이 지워집니다. 클라우드 백업은 앱을 삭제해도 남으므로 아래에서 따로 지워 주세요.",
          },
          {
            type: "ul",
            items: [
              "Android: Google Play 게임즈의 설정에서 Jewel Tea House의 게임 데이터를 삭제합니다.",
              "iOS: 기기의 `설정`에서 iCloud 저장 공간 관리로 이동해 Jewel Tea House의 데이터를 삭제합니다.",
            ],
          },
          {
            type: "p",
            text: `이용자는 개인정보의 열람, 정정, 삭제, 처리 정지를 요청하거나 처리에 반대하고 동의를 철회할 수 있습니다. ${company.email} 로 요청해 주세요. 앱에는 회원 정보가 없어 특정 이용자의 분석 기록이나 오류 기록을 찾지 못할 수 있으며, 이 경우 그 이유를 안내합니다.`,
          },
        ],
      },
      {
        heading: "10. 티룸 사진 공유",
        blocks: [
          {
            type: "p",
            text: "촬영한 티룸 사진은 이용자가 공유 버튼을 누를 때만 기기의 공유 창으로 전달됩니다. 운영자에게는 전송되지 않으며, 공유한 뒤에는 이용자가 선택한 앱의 정책이 적용됩니다.",
          },
        ],
      },
      {
        heading: "11. 아동의 개인정보",
        blocks: [
          {
            type: "p",
            text: "앱은 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 알면서 수집하지 않습니다. 아동의 정보가 수집되었다고 판단되면 아래 연락처로 알려 주세요. 확인한 뒤 필요한 조치를 하겠습니다.",
          },
        ],
      },
      {
        heading: "12. 안전성 확보와 파기",
        blocks: [
          {
            type: "p",
            text: "정보는 암호화된 통신으로 전송하며, 분석과 오류 기록을 볼 수 있는 사람을 업무에 필요한 최소한으로 제한합니다. 보유 기간이 끝나거나 필요 없어진 정보는 복구할 수 없는 방법으로 지체 없이 삭제합니다.",
          },
        ],
      },
      {
        heading: "13. 개인정보 보호책임자와 문의",
        blocks: [
          {
            type: "ul",
            items: [
              "운영자: 비바스페이스",
              `개인정보 보호책임자: ${company.ceo} (대표)`,
              `이메일: ${company.email}`,
            ],
          },
          {
            type: "p",
            text: "개인정보 침해에 관한 상담이나 신고는 개인정보분쟁조정위원회(국번 없이 1833-6972), 개인정보침해신고센터(국번 없이 118)에서도 할 수 있습니다. 다른 나라의 이용자는 거주 지역의 개인정보 감독기관에 문의할 수 있습니다.",
          },
        ],
      },
      {
        heading: "14. 방침의 변경",
        blocks: [
          {
            type: "p",
            text: "앱의 기능이나 정보 처리 방식이 바뀌면 이 방침을 고치고 시행일을 갱신합니다. 변경 내용은 시행 7일 전부터, 이용자에게 불리하거나 중요한 변경은 30일 전부터 이 페이지에 알립니다.",
          },
        ],
      },
    ],
  },
  en: {
    title: "Jewel Tea House Privacy Policy",
    tabLabel: "English",
    description:
      "What the jewel puzzle game Jewel Tea House stores on your device, what it uses for analytics, ads and crash reports, and how to delete it.",
    effectiveLabel: "Effective date",
    effectiveDate: "December 23, 2026",
    intro:
      "VIVASPACE (the “Operator”) runs the mobile game Jewel Tea House (the “App”) and handles player information in line with applicable privacy laws, including the Personal Information Protection Act of Korea. This policy explains what the App processes, why, and how you can delete it.",
    sections: [
      {
        heading: "1. At a glance",
        blocks: [
          {
            type: "ul",
            items: [
              "There is no VIVASPACE account, and the App does not ask for your name, email address or phone number.",
              "Game progress is stored on your device. If you connect a game account, it is backed up to your own Google or Apple account. It is not sent to a server run by the Operator.",
              "The App uses Google services to improve the game, find crashes and show ads. Device information and usage records are sent to Google for these purposes.",
              "There are no in-app purchases, so no payment information is processed.",
            ],
          },
        ],
      },
      {
        heading: "2. Information stored on your device",
        blocks: [
          {
            type: "p",
            text: "The following is stored on your device so that you can continue your game and keep your settings.",
          },
          {
            type: "ul",
            items: [
              "Stage progress and completed pictures",
              "Daily puzzle records: the puzzle in progress, last completion date, streak, stamps and passes",
              "Decorations you have earned, your tea room arrangement and favorites",
              "Language, music, sound effect and vibration settings",
              "If you connect a game account, an identifier for that account, used to check whether the account has changed",
            ],
          },
        ],
      },
      {
        heading: "3. Game accounts and cloud backup",
        blocks: [
          {
            type: "p",
            text: "Progress is backed up and restored through Google Play Games on Android, and through Game Center and iCloud on iOS. Your progress, daily puzzle records, decorations, room arrangement and the time of each save are stored in your own Google or Apple account.",
          },
          {
            type: "p",
            text: "The Operator does not copy these backups to a separate server. You can play without connecting an account, in which case your progress stays only on your device.",
          },
        ],
      },
      {
        heading: "4. Information collected automatically",
        blocks: [
          {
            type: "p",
            text: "When you use the App, the following information is generated automatically and sent to Google.",
          },
          {
            type: "ul",
            items: [
              "Usage analytics (Google Analytics for Firebase): starts and ends of stages and daily puzzles, puzzle number, number of moves, play time, tutorial steps, number of hints shown, whether an interstitial ad was shown, rewarded ad results, decorations earned and placed, stamp card views, streak length, number of stamps and passes, pass use, app opens and session length, device model, operating system, approximate region and an identifier for the app installation. This is used to improve the game. Analytics is configured not to collect the advertising identifier.",
              "Crash reports (Firebase Crashlytics): error details and the state of the App at the time, device model, operating system version and an identifier for the app installation. This is used to find and fix crashes.",
              "Ads (Google AdMob): IP address and the approximate location estimated from it, device identifiers such as the advertising identifier, interactions such as ad views and taps, and app performance and diagnostic information. This is used to show ads, measure them and prevent fraud.",
            ],
          },
          {
            type: "p",
            text: "The Operator does not link this information to a name or contact details, and does not add a user ID to crash reports. The App does not access your precise location, contacts, microphone or photo library.",
          },
        ],
      },
      {
        heading: "5. Advertising",
        blocks: [
          {
            type: "p",
            text: "The App shows banner, interstitial and rewarded ads. It requests non-personalized ads, which are not based on your interests. Non-personalized ads may still use device identifiers for frequency capping, aggregated reporting and fraud prevention.",
          },
          {
            type: "p",
            text: "Where consent is required, such as in the European Economic Area and the United Kingdom, a Google consent screen is shown before ads are requested. Players in those regions can change their choice under `Ad privacy choices` in the App settings.",
          },
          {
            type: "p",
            text: "You can also delete your advertising identifier or limit tracking in your device settings.",
          },
        ],
      },
      {
        heading: "6. Legal bases",
        blocks: [
          {
            type: "p",
            text: "Game progress is stored and backed up to provide the game features you ask for.",
          },
          {
            type: "p",
            text: "Usage analytics relies on our legitimate interest in improving the game. Where consent is required, such as in the European Economic Area and the United Kingdom, analytics starts only if you agree to the relevant items on the consent screen. Gameplay records from before you agree are not sent to Google, and are discarded if you decline. If you withdraw consent under `Ad privacy choices`, analytics stops from that point, and records already sent remain for the period in section 8. In those regions, ads also rely on your consent.",
          },
          {
            type: "p",
            text: "Crash reporting relies on our legitimate interest in keeping the App stable. It runs from the time the App starts, regardless of your analytics choice.",
          },
        ],
      },
      {
        heading: "7. Transfers to Google",
        blocks: [
          {
            type: "p",
            text: "Google processes analytics and crash reports on behalf of the Operator. For advertising, Google may also process information under its own policies. This means that information is transferred to other countries.",
          },
          {
            type: "ul",
            items: [
              "Recipient: Google LLC (1600 Amphitheatre Parkway, Mountain View, CA 94043, USA)",
              "Countries: the United States and other countries where Google or its agents maintain facilities",
              "Information: the items listed in section 4",
              "When and how: sent over an encrypted connection while you use the App",
              "Purposes: analytics, crash reporting, showing and measuring ads, and fraud prevention",
              "Retention: the periods listed in section 8",
            ],
          },
          {
            type: "p",
            text: "If you do not want this transfer, you can stop using the App by deleting it. The App cannot be used without these services.",
          },
          {
            type: "p",
            text: "To learn how Google uses this information, see https://policies.google.com/technologies/partner-sites and the Google Privacy Policy at https://policies.google.com/privacy",
          },
          {
            type: "p",
            text: "The Operator does not sell personal information, and does not provide it to third parties other than those described above unless required by law.",
          },
        ],
      },
      {
        heading: "8. Retention",
        blocks: [
          {
            type: "ul",
            items: [
              "Game progress on your device: until you clear the App data or delete the App",
              "Cloud backups: until you delete them from your Google or Apple account",
              "Usage analytics: up to 14 months from collection. Statistics that do not identify anyone may be kept longer.",
              "Crash reports: Google begins removing them after 90 days",
              "Advertising information: as set out in the Google Privacy Policy",
              "Support emails: three years after the request is closed",
            ],
          },
        ],
      },
      {
        heading: "9. Deletion and your rights",
        blocks: [
          {
            type: "p",
            text: "Deleting the App removes the game progress stored on your device. Cloud backups remain after the App is deleted, so please remove them separately.",
          },
          {
            type: "ul",
            items: [
              "Android: delete the Jewel Tea House game data in the Google Play Games settings.",
              "iOS: in the device `Settings`, open iCloud storage management and delete the Jewel Tea House data.",
            ],
          },
          {
            type: "p",
            text: `You may ask to access, correct or delete your personal information or to restrict its processing, object to processing, or withdraw consent. Depending on where you live, you may also have the right to receive a copy in a portable format. Send requests to ${company.email} . Because the App has no member accounts, we may be unable to find the analytics or crash records of a particular player. If so, we will explain why.`,
          },
        ],
      },
      {
        heading: "10. Sharing tea room photos",
        blocks: [
          {
            type: "p",
            text: "A tea room photo is passed to the share sheet on your device only when you tap the share button. It is not sent to the Operator. After you share it, the policies of the app you chose apply.",
          },
        ],
      },
      {
        heading: "11. Children",
        blocks: [
          {
            type: "p",
            text: "The App is not directed to children under 14, or under the higher age set by the law where they live, and we do not knowingly collect their personal information. If you believe a child’s information has been collected, please contact us and we will take the necessary steps.",
          },
        ],
      },
      {
        heading: "12. Security and disposal",
        blocks: [
          {
            type: "p",
            text: "Information is sent over encrypted connections, and access to analytics and crash records is limited to the people who need it. Information that is no longer needed or has passed its retention period is deleted without delay in a way that cannot be recovered.",
          },
        ],
      },
      {
        heading: "13. Privacy contact",
        blocks: [
          {
            type: "ul",
            items: [
              "Operator: VIVASPACE, Republic of Korea",
              `Privacy officer: ${company.ceo} (CEO)`,
              `Email: ${company.email}`,
            ],
          },
          {
            type: "p",
            text: "You may also contact the data protection authority where you live.",
          },
        ],
      },
      {
        heading: "14. Changes to this policy",
        blocks: [
          {
            type: "p",
            text: "If the App’s features or data practices change, we will update this policy and its effective date. Changes are posted on this page at least 7 days before they take effect, or at least 30 days before for material changes or changes that are unfavorable to players.",
          },
        ],
      },
    ],
  },
};
