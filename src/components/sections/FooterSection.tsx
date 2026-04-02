import Image from 'next/image'
import Link from 'next/link'
import { fetchFooter } from '@/lib/api'
import { ErrorState } from '@/components/ui/ErrorState'
import { FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'
import { MdLocationOn, MdPhone, MdEmail } from 'react-icons/md'

const socialIcons: Record<string, JSX.Element> = {
  Twitter: <FaTwitter className="w-5 h-5" />,
  Instagram: <FaInstagram className="w-5 h-5" />,
  YouTube: <FaYoutube className="w-5 h-5" />,
}

export async function FooterSection() {
  let footerData
  try {
    footerData = await fetchFooter()
  } catch {
    return (
      <footer className="bg-ink-900 border-t border-saffron-800/20 py-8 px-4 text-center">
        <ErrorState message="Failed to load footer." />
      </footer>
    )
  }

  return (
    <footer className="bg-ink-900 border-t border-saffron-800/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-600/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src={footerData.logo}
                alt="PrabhuBhakti"
                width={32}
                height={32}
                className="opacity-90"
              />
              <span className="font-heading text-parchment-50 text-lg tracking-widest">
                PrabhuBhakti
              </span>
            </div>
            <p className="font-body text-sm text-parchment-100/50 leading-relaxed max-w-xs">
              Empowering individuals with authentic Vedic knowledge, spiritual
              guidance, and expert astrology sessions.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-widest text-parchment-50 mb-5 uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerData.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-parchment-100/50 hover:text-saffron-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-widest text-parchment-50 mb-5 uppercase">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-parchment-100/50">
                <MdLocationOn className="w-4 h-4 shrink-0" />
                <p>123 Spritual way, Rishikesh, Uttarakhand, 249201</p>
              </li>
              <li className="flex items-center gap-3 text-parchment-100/50">
                <MdPhone className="w-4 h-4 shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="font-body text-sm hover:text-saffron-400 transition-colors duration-200"
                >
                  +91 98765 43210
                </a>
              </li>

              <li className="flex items-center gap-3 text-parchment-100/50">
                <MdEmail className="w-4 h-4 shrink-0" />
                <a
                  href="mailto:namaste@prabhubhakti.com"
                  className="font-body text-sm hover:text-saffron-400 transition-colors duration-200"
                >
                  namaste@prabhubhakti.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-widest text-parchment-50 mb-5 uppercase">
              Follow Us
            </h4>
            <div className="flex gap-3 mb-8">
              {footerData.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="w-10 h-10 rounded-full border border-saffron-800/30 flex items-center justify-center text-parchment-100/50 hover:text-saffron-400 hover:border-saffron-500/50 transition-all duration-200"
                >
                  {socialIcons[social.platform] ?? (
                    <span className="text-xs">{social.platform[0]}</span>
                  )}
                </a>
              ))}
            </div>

            <h4 className="font-heading text-sm tracking-widest text-parchment-50 mb-4 uppercase">
              Newsletter
            </h4>
            <div className="flex items-stretch">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 min-w-0 bg-ink-800 border border-saffron-800/30 border-r-0 rounded-l-md px-3 py-2 font-body text-sm text-parchment-100 placeholder:text-parchment-100/30 focus:outline-none focus:border-saffron-600/50 transition-colors duration-200"
              />
              <button
                type="button"
                className="px-4 py-2 bg-saffron-500 hover:bg-saffron-400 text-ink-900 font-heading text-sm tracking-wider rounded-r-md transition-colors duration-200 whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-saffron-800/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-parchment-100/35 tracking-wider">
            {footerData.copyright}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="font-body text-xs text-parchment-100/35 hover:text-parchment-100/60 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-body text-xs text-parchment-100/35 hover:text-parchment-100/60 transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
