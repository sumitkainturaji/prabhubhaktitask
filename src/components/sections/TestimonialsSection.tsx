import { fetchTestimonials } from '@/lib/api'
import { ErrorState, EmptyState } from '@/components/ui/ErrorState'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`text-2xl ${i < rating ? 'text-yellow-400' : 'text-gray-200'}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 1)
}

export async function TestimonialsSection() {
  let testimonials
  try {
    testimonials = await fetchTestimonials()
  } catch (error) {
    console.error('Failed to fetch testimonials:', error)
    return (
      <section id="testimonials" className="bg-white py-20">
        <ErrorState message="Failed to load testimonials." />
      </section>
    )
  }

  if (!testimonials || testimonials.length === 0) {
    return (
      <section id="testimonials" className="bg-white py-20">
        <EmptyState label="No testimonials yet." />
      </section>
    )
  }

  const displayedTestimonials = testimonials.slice(0, 4)

  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className=" mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            What Our Students Say
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl ">
            Read success stories and experiences from our community of learners.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedTestimonials.map((testimonial, i) => (
            <div
              key={testimonial.id}
              className="bg-white border border-gray-100 hover:border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <StarRating rating={testimonial.rating} />

              <p className="mt-6 text-gray-700 leading-relaxed flex-1">
                "{testimonial.feedback}"
              </p>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-100">
                <div className="w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-lg">
                    {getInitials(testimonial.name)}
                  </span>
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
