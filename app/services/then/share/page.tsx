import { ServiceShare, shareMetadata } from "@/components/ServiceShare";

const share = {
  slug: "then",
  title: "Then - 언제 했더라?",
  description: "마지막으로 언제 했는지, 간단하게 기록하세요.",
};

export const metadata = shareMetadata(share);

export default function SharePage() {
  return <ServiceShare {...share} />;
}
