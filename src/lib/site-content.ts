import creativeActivity from "@/assets/services/creative-activity.png";
import guidedActivity from "@/assets/services/guided-activity.png";
import physiotherapySession from "@/assets/services/physiotherapy-session.png";
import { SERVICES, type ServiceDetail } from "@/lib/constants";

export type ServiceWithSlug = ServiceDetail & { slug: string };

const slugify = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const serviceSlugs = [
  "pediatric-physiotherapy",
  "speech-therapy",
  "occupational-therapy",
  "behaviour-therapy",
  "special-education",
  "psychological-counselling",
];

export const SERVICE_PAGES: ServiceWithSlug[] = SERVICES.map((service, index) => ({
  ...service,
  slug: serviceSlugs[index] ?? slugify(service.title),
}));

// Active hero carousel assets are sourced from src/assets/services.
// The src/assets/hero folder is intentionally not used in the app right now.
export const HERO_IMAGES = [
  creativeActivity,
  guidedActivity,
  physiotherapySession,
  creativeActivity,
];

export const GALLERY_IMAGE_FILES = [
  "g_img1.png",
  "g_img2.png",
  "g_img3.png",
  "g_img4.jpg",
  "g_img5.jpg",
  "g_img6.jpg",
  "g_img7.jpg",
  "g_img8.jpg",
  "g_img9.jpg",
  "g_img10.jpg",
  "g_img11.jpg",
  "g_img12.jpg",
  "g_img13.jpg",
  "g_img14.jpg",
  "g_img15.jpg",
  "g_img16.jpg",
  "g_img17.jpg",
  "g_img18.jpg",
  "g_img19.jpg",
  "g_img20.jpg",
  "g_img21.jpg",
  "g_img22.jpg",
  "g_img23.jpg",
  "g_img24.jpg",
  "g_img25.jpg",
  "g_img26.jpg",
  "g_img27.jpg",
  "g_img28.jpg",
  "g_img29.jpg",
];

export const FACILITY_IMAGES = [
  ...GALLERY_IMAGE_FILES.map((file) => ({ image: `/images/gallery/${file}` })),
  { image: creativeActivity },
];

export function getServiceBySlug(slug: string) {
  return SERVICE_PAGES.find((service) => service.slug === slug);
}
