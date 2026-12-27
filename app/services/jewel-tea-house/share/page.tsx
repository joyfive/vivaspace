import { ServiceShare, shareMetadata } from "@/components/ServiceShare";

const share = {
  slug: "jewel-tea-house",
  title: "Jewel Tea House",
  description: "보석으로 그림을 완성하고, 모은 소품으로 나만의 티룸을 꾸며 보세요.",
};

export const metadata = shareMetadata(share);

export default function SharePage() {
  return <ServiceShare {...share} />;
}
