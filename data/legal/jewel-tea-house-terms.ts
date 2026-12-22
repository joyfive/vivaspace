/**
 * Jewel Tea House 이용약관 (국문 · 영문).
 *
 * 인앱 결제를 넣으면 아이템 조항을 먼저 고쳐야 합니다.
 * 본문 블록의 표기 규칙은 data/prose.ts 에 있습니다.
 */

import { company } from "@/data/company";
import type { Locale, PolicyDocument } from "@/data/legal/types";

export const jewelTeaHouseTerms: Record<Locale, PolicyDocument> = {
  ko: {
    title: "Jewel Tea House 이용약관",
    tabLabel: "국문",
    description:
      "보석 퍼즐 게임 Jewel Tea House의 이용 조건, 광고와 보상, 기록 백업, 책임 범위를 안내합니다.",
    effectiveLabel: "시행일",
    effectiveDate: "2026년 12월 23일",
    intro:
      "이 약관은 비바스페이스(이하 “운영자”)가 제공하는 모바일 게임 Jewel Tea House(이하 “앱”)를 이용하는 조건을 정합니다. 앱을 설치하거나 이용하면 이 약관이 적용됩니다.",
    sections: [
      {
        heading: "제1조 (이용 조건)",
        blocks: [
          {
            type: "p",
            text: "앱은 무료로 제공하며 비바스페이스 회원가입 없이 이용할 수 있습니다. 미성년자는 보호자의 동의를 받고 이용해 주세요. 데이터 통신 요금은 이용자가 가입한 통신사의 요금제에 따라 발생할 수 있습니다.",
          },
        ],
      },
      {
        heading: "제2조 (이용 권한)",
        blocks: [
          {
            type: "p",
            text: "운영자는 이용자가 개인적이고 비상업적인 목적으로 앱을 이용할 수 있는 권한을 부여합니다. 이 권한은 독점적이지 않으며 다른 사람에게 양도할 수 없습니다.",
          },
        ],
      },
      {
        heading: "제3조 (광고와 보상)",
        blocks: [
          {
            type: "ul",
            items: [
              "앱에는 배너, 전면, 보상형 광고가 표시됩니다.",
              "보상형 광고를 끝까지 보면 트레이 칸 추가나 스테이지 다시 시작처럼 화면에 안내된 보상을 받습니다. 광고를 중간에 닫으면 보상을 받지 못할 수 있습니다.",
              "지역, 네트워크, 광고 제공 상황에 따라 광고가 나오지 않을 수 있으며, 이때는 보상형 광고를 이용할 수 없습니다.",
              "광고에 나온 상품과 서비스는 해당 광고주가 책임지고 제공합니다.",
            ],
          },
        ],
      },
      {
        heading: "제4조 (게임 안의 아이템)",
        blocks: [
          {
            type: "p",
            text: "도안, 소품, 이용권 등 게임 안의 아이템은 앱에서만 쓸 수 있습니다. 현금이나 다른 재화로 바꾸거나 다른 사람에게 팔거나 양도할 수 없습니다. 현재 앱에는 인앱 결제가 없으며, 유료 상품을 도입하면 가격과 환불 조건을 먼저 안내하고 이 약관을 고칩니다.",
          },
        ],
      },
      {
        heading: "제5조 (기록의 저장과 백업)",
        blocks: [
          {
            type: "ul",
            items: [
              "게임 기록은 기기에 저장되며, 게임 계정을 연결하면 Google Play 게임즈 또는 Game Center와 iCloud에 백업됩니다.",
              "계정을 연결하지 않고 앱을 삭제하거나 기기를 바꾸면 기록을 복구할 수 없습니다.",
              "백업은 네트워크와 Google 또는 Apple의 서비스 상태에 따라 늦어지거나 실패할 수 있습니다. 운영자는 기록의 사본을 보관하지 않습니다.",
            ],
          },
        ],
      },
      {
        heading: "제6조 (하지 말아야 할 행동)",
        blocks: [
          {
            type: "ul",
            items: [
              "앱을 변조하거나, 법령이 허용하는 범위를 넘어 역설계하는 행위",
              "자동화 프로그램이나 오류를 이용해 게임 기록 또는 광고 보상을 부정하게 얻는 행위",
              "앱의 그림, 음악, 도안 등을 허락 없이 복제해 배포하거나 상업적으로 이용하는 행위",
              "앱이나 연결된 서비스의 정상적인 운영을 방해하는 행위",
              "그 밖에 법령을 위반하거나 다른 사람의 권리를 침해하는 행위",
            ],
          },
        ],
      },
      {
        heading: "제7조 (지식재산권과 티룸 사진)",
        blocks: [
          {
            type: "p",
            text: "앱과 앱에 포함된 그림, 음악, 도안, 이름, 로고에 관한 권리는 운영자 또는 정당한 권리자에게 있습니다.",
          },
          {
            type: "p",
            text: "이용자는 앱의 촬영 기능으로 만든 티룸 사진과 게임 화면을 개인적인 용도로 저장하고, 소셜 미디어나 블로그, 영상에 공유할 수 있습니다.",
          },
        ],
      },
      {
        heading: "제8조 (앱의 변경과 종료)",
        blocks: [
          {
            type: "p",
            text: "운영자는 기능 개선, 오류 수정, 법령이나 스토어 정책의 변경에 따라 앱의 내용을 바꿀 수 있습니다. 앱 제공을 종료할 때는 30일 전에 앱 또는 이 페이지에 알립니다. 긴급한 보안 문제처럼 미리 알리기 어려운 경우에는 가능한 한 빨리 알립니다.",
          },
        ],
      },
      {
        heading: "제9조 (이용 제한)",
        blocks: [
          {
            type: "p",
            text: "이용자가 이 약관을 중대하게 위반하면 운영자는 앱 이용 권한을 종료할 수 있습니다. 이용자는 언제든지 앱을 삭제해 이용을 끝낼 수 있습니다.",
          },
        ],
      },
      {
        heading: "제10조 (책임의 범위)",
        blocks: [
          {
            type: "p",
            text: "운영자는 앱을 안정적으로 제공하기 위해 노력하지만, 모든 기기에서 중단이나 오류 없이 동작한다고 보장하지는 않습니다.",
          },
          {
            type: "p",
            text: "운영자는 천재지변, 통신 장애, 이용자의 기기 문제, Google이나 Apple 등 외부 서비스의 장애처럼 운영자의 책임이 없는 사유로 생긴 손해에 대해 책임지지 않습니다. 다만 운영자의 고의나 과실로 생긴 손해에 대한 책임과 법령이 보장하는 소비자의 권리는 제한되지 않습니다.",
          },
        ],
      },
      {
        heading: "제11조 (앱 마켓)",
        blocks: [
          {
            type: "p",
            text: "이 약관은 이용자와 비바스페이스 사이의 약속이며, Apple과 Google은 앱의 내용이나 고객지원에 책임을 지지 않습니다. 이용자는 앱을 내려받은 마켓의 약관도 지켜야 합니다.",
          },
          {
            type: "p",
            text: "App Store에서 앱을 받은 경우 Apple과 그 자회사는 이 약관의 제3자 수익자로서 이용자에게 약관의 이행을 요구할 수 있습니다.",
          },
        ],
      },
      {
        heading: "제12조 (개인정보)",
        blocks: [
          {
            type: "p",
            text: `앱이 처리하는 정보는 Jewel Tea House 개인정보처리방침에서 확인할 수 있습니다. ${company.siteUrl}/services/jewel-tea-house/privacy`,
          },
        ],
      },
      {
        heading: "제13조 (약관의 변경)",
        blocks: [
          {
            type: "p",
            text: "운영자는 관련 법령을 어기지 않는 범위에서 이 약관을 바꿀 수 있습니다. 변경할 때는 적용일과 이유를 적용 7일 전부터, 이용자에게 불리한 변경은 30일 전부터 이 페이지에 알립니다. 변경된 약관에 동의하지 않으면 앱을 삭제하고 이용을 끝낼 수 있습니다.",
          },
        ],
      },
      {
        heading: "제14조 (준거법과 분쟁 해결)",
        blocks: [
          {
            type: "p",
            text: "이 약관은 대한민국 법령에 따라 해석합니다. 분쟁이 생기면 먼저 협의해 해결하도록 노력하며, 소송은 「민사소송법」에 따른 관할 법원에 제기합니다. 이용자가 거주하는 나라의 법령이 보장하는 소비자 보호는 그대로 적용됩니다.",
          },
        ],
      },
      {
        heading: "제15조 (문의)",
        blocks: [
          {
            type: "ul",
            items: [
              "운영자: 비바스페이스",
              `이메일: ${company.email}`,
            ],
          },
        ],
      },
    ],
  },
  en: {
    title: "Jewel Tea House Terms of Use",
    tabLabel: "English",
    description:
      "Terms for playing the jewel puzzle game Jewel Tea House, including ads and rewards, progress backup and liability.",
    effectiveLabel: "Effective date",
    effectiveDate: "December 23, 2026",
    intro:
      "These terms set out the conditions for using Jewel Tea House (the “App”), a mobile game provided by VIVASPACE (the “Operator”). They apply when you install or use the App.",
    sections: [
      {
        heading: "1. Using the App",
        blocks: [
          {
            type: "p",
            text: "The App is free and does not require a VIVASPACE account. If you are a minor, please get permission from a parent or guardian. Your mobile carrier may charge for data.",
          },
        ],
      },
      {
        heading: "2. License",
        blocks: [
          {
            type: "p",
            text: "The Operator grants you a non-exclusive, non-transferable license to use the App for personal, non-commercial purposes.",
          },
        ],
      },
      {
        heading: "3. Ads and rewards",
        blocks: [
          {
            type: "ul",
            items: [
              "The App shows banner, interstitial and rewarded ads.",
              "If you watch a rewarded ad to the end, you receive the reward shown on screen, such as extra tray slots or a stage restart. You may not receive the reward if you close the ad early.",
              "Ads may be unavailable depending on your region, network or ad supply. Rewarded ads cannot be used at those times.",
              "Advertisers are responsible for the products and services shown in their ads.",
            ],
          },
        ],
      },
      {
        heading: "4. In-game items",
        blocks: [
          {
            type: "p",
            text: "Pictures, decorations, passes and other in-game items can be used only in the App. They cannot be exchanged for money or anything else of value, sold, or transferred to others. The App currently has no in-app purchases. If paid items are introduced, we will first explain the price and refund conditions and update these terms.",
          },
        ],
      },
      {
        heading: "5. Saving and backing up progress",
        blocks: [
          {
            type: "ul",
            items: [
              "Progress is stored on your device. If you connect a game account, it is backed up through Google Play Games, or through Game Center and iCloud.",
              "If you delete the App or change devices without connecting an account, your progress cannot be recovered.",
              "Backups may be delayed or fail depending on your network and on Google or Apple services. The Operator does not keep a copy of your progress.",
            ],
          },
        ],
      },
      {
        heading: "6. Things you must not do",
        blocks: [
          {
            type: "ul",
            items: [
              "Modify the App, or reverse engineer it beyond what the law allows",
              "Use automated tools or bugs to gain progress or ad rewards unfairly",
              "Copy and distribute the App’s art, music or puzzle pictures, or use them commercially, without permission",
              "Interfere with the normal operation of the App or connected services",
              "Break the law or infringe the rights of others in any other way",
            ],
          },
        ],
      },
      {
        heading: "7. Intellectual property and tea room photos",
        blocks: [
          {
            type: "p",
            text: "Rights in the App and its art, music, puzzle pictures, names and logos belong to the Operator or their rightful owners.",
          },
          {
            type: "p",
            text: "You may save tea room photos and screenshots for personal use and share them on social media, blogs and in videos.",
          },
        ],
      },
      {
        heading: "8. Changes and discontinuation",
        blocks: [
          {
            type: "p",
            text: "The Operator may change the App to improve features, fix errors, or follow changes in the law or store policies. If the App is discontinued, we will announce it in the App or on this page 30 days in advance. Where advance notice is not practical, such as an urgent security issue, we will announce it as soon as possible.",
          },
        ],
      },
      {
        heading: "9. Termination",
        blocks: [
          {
            type: "p",
            text: "If you seriously breach these terms, the Operator may end your license to use the App. You may stop using the App at any time by deleting it.",
          },
        ],
      },
      {
        heading: "10. Liability",
        blocks: [
          {
            type: "p",
            text: "The Operator works to keep the App stable but does not guarantee that it will run without interruption or error on every device.",
          },
          {
            type: "p",
            text: "The Operator is not liable for damage caused by events for which it is not responsible, such as natural disasters, network failures, problems with your device, or failures of external services such as those of Google or Apple. This does not limit liability for damage caused by the Operator’s intent or negligence, or any consumer rights guaranteed by law.",
          },
        ],
      },
      {
        heading: "11. App stores",
        blocks: [
          {
            type: "p",
            text: "These terms are between you and VIVASPACE. Apple and Google are not responsible for the App’s content or support. You must also follow the terms of the store from which you downloaded the App.",
          },
          {
            type: "p",
            text: "If you downloaded the App from the App Store, Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.",
          },
        ],
      },
      {
        heading: "12. Privacy",
        blocks: [
          {
            type: "p",
            text: `The Jewel Tea House Privacy Policy explains what information the App processes. ${company.siteUrl}/services/jewel-tea-house/privacy?lan=en`,
          },
        ],
      },
      {
        heading: "13. Changes to these terms",
        blocks: [
          {
            type: "p",
            text: "The Operator may change these terms within the limits of the law. The effective date and reason will be posted on this page at least 7 days in advance, or at least 30 days in advance for changes that are unfavorable to players. If you do not agree, you may delete the App and stop using it.",
          },
        ],
      },
      {
        heading: "14. Governing law and disputes",
        blocks: [
          {
            type: "p",
            text: "These terms are governed by the laws of the Republic of Korea. We will first try to resolve any dispute through discussion. Lawsuits are filed with the court that has jurisdiction under the Civil Procedure Act of Korea. Consumer protections guaranteed by the law of the country where you live continue to apply.",
          },
        ],
      },
      {
        heading: "15. Contact",
        blocks: [
          {
            type: "ul",
            items: [
              "Operator: VIVASPACE",
              `Email: ${company.email}`,
            ],
          },
        ],
      },
    ],
  },
};
