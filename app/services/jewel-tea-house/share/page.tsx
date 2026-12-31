import { ServiceShare, shareMetadata } from "@/components/ServiceShare";

const share = {
  slug: "jewel-tea-house",
  title: "Jewel Tea House",
  image: {
    url: "/images/products/jewel-tea-house/play/feature-graphic.png",
    alt: "Jewel Tea House 로고와 보석으로 완성한 딸기 케이크",
    width: 1024,
    height: 500,
  },
  description: "보석으로 그림을 완성하고, 모은 소품으로 나만의 티룸을 꾸며 보세요.",
};

export const metadata = shareMetadata(share);

export default function SharePage() {
  return <ServiceShare {...share} />;
}
