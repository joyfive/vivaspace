/**
 * 제품별 법적 고지(개인정보처리방침 · 이용약관)의 공통 형태.
 *
 * 본문 블록의 표기 규칙은 data/prose.ts 에 있습니다.
 */

import type { Section } from "@/data/prose";

export type Locale = "ko" | "en";

export const locales = ["ko", "en"] as const;

/** 값이 없거나 알 수 없는 값이면 국문으로 떨어집니다. */
export function resolveLocale(value: string | string[] | undefined): Locale {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "en" ? "en" : "ko";
}

export type PolicyDocument = {
  title: string;
  /** 검색 결과 · 공유 카드에 쓰는 한 줄 설명 */
  description: string;
  effectiveLabel: string;
  effectiveDate: string;
  intro: string;
  sections: Section[];
  /** 언어 전환 탭에 쓰는 이름 */
  tabLabel: string;
};
