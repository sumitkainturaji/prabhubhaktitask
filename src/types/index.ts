// Hero
export interface HeroData {
  title: string
  subtitle: string
  cta: { label: string; link: string }
  image: string
}

// Ebook
export interface Ebook {
  id: string
  title: string
  author: string
  price: number
  thumbnail: string
}

// Course
export interface Course {
  id: string
  title: string
  instructor: string
  price: number
  duration: string
  level: string
  thumbnail: string
}

// Webinar
export interface Webinar {
  id: string
  title: string
  speaker: string
  date: string
  time: string
  price: number
  thumbnail: string
}

// About
export interface AboutStat {
  label: string
  value: string
}
export interface AboutData {
  title: string
  description: string
  stats: AboutStat[]
}

// Testimonial
export interface Testimonial {
  id: string
  name: string
  feedback: string
  rating: number
}

// Footer
export interface FooterLink {
  label: string
  href: string
}

export interface FooterSocial {
  platform: string
  url: string
}

export interface FooterContact {
  address: string
  phone: string
  email: string
}

export interface FooterData {
  logo: string
  links: FooterLink[]
  socials: FooterSocial[]
  contact: FooterContact
  copyright: string
}

// Generic API state
export type ApiState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T }
