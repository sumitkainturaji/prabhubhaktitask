import Image from 'next/image'
import { fetchWebinars, formatPrice } from '@/lib/api'
import { ErrorState, EmptyState } from '@/components/ui/ErrorState'

export async function WebinarsSection() {
  let webinars
  try {
    webinars = await fetchWebinars()
  } catch (error) {
    console.error('Failed to fetch webinars:', error)
    return (
      <section id="webinars" className="bg-white py-16">
        <ErrorState message="Failed to load webinars." />
      </section>
    )
  }

  if (!webinars || webinars.length === 0) {
    return (
      <section id="webinars" className="bg-white py-16">
        <EmptyState label="No upcoming webinars at the moment." />
      </section>
    )
  }

  const sorted = [...webinars].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )
  const displayedWebinars = sorted.slice(0, 4)

  return (
    <section id="webinars" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <h2 className="text-3xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Upcoming Live Webinars
        </h2>
        <p className="mt-3 text-lg text-gray-600 max-w-3xl">
          Join our experts for interactive sessions on predicting the future and
          finding spiritual balance.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {displayedWebinars.map((webinar) => {
            const webinarDate = new Date(webinar.date)
            const month = webinarDate
              .toLocaleString('default', { month: 'short' })
              .toUpperCase()
            const day = webinarDate.getDate()

            return (
              <div
                key={webinar.id}
                className="group bg-white border border-gray-100 hover:border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-[220px] overflow-hidden bg-gray-100 rounded-t-3xl">
                  <Image
                    src={webinar.thumbnail}
                    alt={webinar.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  <div className="absolute top-4 left-4 bg-white text-center px-3 py-1 rounded-2xl shadow-md border border-gray-100">
                    <div className="text-[10px] font-bold tracking-widest text-orange-600">
                      {month}
                    </div>
                    <div className="text-2xl font-bold text-gray-900 leading-none">
                      {day}
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  {/* Time and Speaker */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span>🕒</span>
                      {webinar.time}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span>👤</span>
                      {webinar.speaker}
                    </div>
                  </div>

                  <h3 className="font-semibold text-[17px] leading-tight text-gray-900 mb-6 line-clamp-2 flex-1">
                    {webinar.title}
                  </h3>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="text-2xl font-semibold text-orange-600">
                      {formatPrice(webinar.price)}
                    </div>
                    <button className="px-6 py-2.5 text-sm  bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 rounded-2xl transition-all font-semibold ">
                      Reserve Seat
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
