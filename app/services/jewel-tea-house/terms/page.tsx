import {
  PolicyPage,
  policyMetadata,
  type PolicyPageConfig,
} from "@/components/PolicyPage";
import { company } from "@/data/company";
import { jewelTeaHouseTerms } from "@/data/legal/jewel-tea-house-terms";

const config: PolicyPageConfig = {
  path: "/services/jewel-tea-house/terms",
  eyebrow: "Terms of Use",
  service: { name: "Jewel Tea House", href: "/services/jewel-tea-house" },
  documents: jewelTeaHouseTerms,
  email: company.email,
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export function generateMetadata({ searchParams }: Props) {
  return policyMetadata(config, searchParams);
}

export default function JewelTeaHouseTermsPage({ searchParams }: Props) {
  return <PolicyPage config={config} searchParams={searchParams} />;
}
