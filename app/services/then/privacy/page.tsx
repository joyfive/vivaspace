import {
  PolicyPage,
  policyMetadata,
  type PolicyPageConfig,
} from "@/components/PolicyPage";
import { THEN_CONTACT_EMAIL, thenPrivacy } from "@/data/legal/then-privacy";

const config: PolicyPageConfig = {
  path: "/services/then/privacy",
  eyebrow: "Privacy Policy",
  service: { name: "Then", href: "/services/then" },
  documents: thenPrivacy,
  email: THEN_CONTACT_EMAIL,
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export function generateMetadata({ searchParams }: Props) {
  return policyMetadata(config, searchParams);
}

export default function ThenPrivacyPage({ searchParams }: Props) {
  return <PolicyPage config={config} searchParams={searchParams} />;
}
