import { fetchAbout } from '@/lib/api'

import { ErrorState } from '@/components/ui/ErrorState'

export async function AboutSection() {
  let about
  try {
    about = await fetchAbout()
  } catch {
    return (
      <section id="about" className="bg-white py-20">
        <ErrorState message="Failed to load about section." />
      </section>
    )
  }

  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold text-gray-900 tracking-tight mb-6">
          About Us
        </h2>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We aim to bring authentic Vedic knowledge to everyone through modern
          digital platforms. Learn from experienced astrologers and spiritual
          mentors.
        </p>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {about.stats?.map((stat: any, index: number) => (
            <div
              key={index}
              className="flex-1 max-w-[260px] bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="text-6xl font-bold text-orange-600 mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-medium tracking-widest text-gray-500 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
