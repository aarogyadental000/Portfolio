import type { Metadata } from "next";
import { FullGallery } from "@/components/Gallery";
import { clinicInfo, siteUrl } from "@/lib/clinic";
import { readBranchGalleryMap } from "@/lib/gallery";

const ogImage = {
  url: "/images/clinic-bright.webp",
  width: 1920,
  height: 1440,
  alt: `${clinicInfo.name}, bright and modern dental clinic in ${clinicInfo.city}`,
};

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of our modern, clean and comfortable dental clinic in Kathmandu, Nepal.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: `Gallery | ${clinicInfo.shortName}`,
    description:
      "Browse photos of our modern, clean and comfortable dental clinic in Kathmandu, Nepal.",
    url: `${siteUrl}/gallery`,
    siteName: clinicInfo.name,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `Gallery | ${clinicInfo.shortName}`,
    description:
      "Browse photos of our modern, clean and comfortable dental clinic in Kathmandu, Nepal.",
    images: [ogImage.url],
  },
};

export default async function GalleryPage() {
  const imagesByBranch = await readBranchGalleryMap();
  return <FullGallery imagesByBranch={imagesByBranch} />;
}