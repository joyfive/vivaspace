import {
  PolicyPage,
  policyMetadata,
  type PolicyPageConfig,
} from "@/components/PolicyPage";
import { company } from "@/data/company";
import { jewelTeaHousePrivacy } from "@/data/legal/jewel-tea-house-privacy";

const config: PolicyPageConfig = {
  path: "/services/jewel-tea-house/privacy",
  eyebrow: "Privacy Policy",
  service: { name: "Jewel Tea House", href: "/services/jewel-tea-house" },
  documents: jewelTeaHousePrivacy,
  email: company.email,
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export function generateMetadata({ searchParams }: Props) {
  return policyMetadata(config, searchParams);
}

export default function JewelTeaHousePrivacyPage({ searchParams }: Props) {
  return <PolicyPage config={config} searchParams={searchParams} />;
}
