import Image from 'next/image'
import Link from 'next/link'
import { fetchHero } from '@/lib/api'
import { ErrorState } from '@/components/ui/ErrorState'

export async function HeroSection() {
  let hero

  try {
    hero = await fetchHero()
  } catch {
    return (
      <section className="min-h-screen flex items-center justify-center bg-white">
        <ErrorState message="Failed to load hero content." />
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-white flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 lg:pr-12">
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-6xl leading-tight text-gray-900">
            {hero?.title}
          </h1>

          <p className="text-xl text-gray-600 max-w-lg">{hero?.subtitle}</p>

          <Link
            href={hero?.cta?.link || '/courses'}
            className="inline-flex items-center justify-center gap-3 bg-orange-700 hover:bg-orange-800 text-white font-medium px-10 py-4 rounded-full text-lg"
          >
            {hero?.cta?.label || 'Explore'}
            <span className="text-xl">→</span>
          </Link>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[520px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={hero?.image}
              alt="Hero Image"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
