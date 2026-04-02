import type {
  HeroData,
  Ebook,
  Course,
  Webinar,
  AboutData,
  Testimonial,
  FooterData,
} from "@/types";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

async function fetchApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/api/${endpoint}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${endpoint}: ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const fetchHero = () => fetchApi<HeroData>("hero");
export const fetchEbooks = () => fetchApi<Ebook[]>("ebooks");
export const fetchCourses = () => fetchApi<Course[]>("courses");
export const fetchWebinars = () => fetchApi<Webinar[]>("webinars");
export const fetchAbout = () => fetchApi<AboutData>("about");
export const fetchTestimonials = () =>
  fetchApi<Testimonial[]>("testimonials");
export const fetchFooter = () => fetchApi<FooterData>("footer");

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function sortByPrice<T extends { price: number }>(
  items: T[],
  order: "asc" | "desc" = "asc"
): T[] {
  return [...items].sort((a, b) =>
    order === "asc" ? a.price - b.price : b.price - a.price
  );
}

export function filterByLevel<T extends { level: string }>(
  items: T[],
  level: string
): T[] {
  if (!level || level === "All") return items;
  return items.filter((item) =>
    item.level.toLowerCase().includes(level.toLowerCase())
  );
}
