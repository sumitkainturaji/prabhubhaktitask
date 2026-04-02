import Image from 'next/image'
import { fetchCourses, formatPrice } from '@/lib/api'
import { ErrorState, EmptyState } from '@/components/ui/ErrorState'

export async function CoursesSection() {
  let courses
  try {
    courses = await fetchCourses()
  } catch (error) {
    console.error('Failed to fetch courses:', error)
    return (
      <section id="courses" className="bg-white py-16">
        <ErrorState message="Failed to load courses." />
      </section>
    )
  }

  if (!courses || courses.length === 0) {
    return (
      <section id="courses" className="bg-white py-16">
        <EmptyState label="No courses available at the moment." />
      </section>
    )
  }

  const displayedCourses = courses.slice(0, 3)

  return (
    <section id="courses" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Premium Courses
        </h2>
        <p className="mt-3 text-lg text-gray-600 max-w-2xl">
          Master astrology, numerology, and life sciences with structured
          learning programs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-white border border-gray-100 hover:border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-[240px] overflow-hidden bg-gray-100 rounded-t-3xl">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 text-xs font-medium px-3 py-1 rounded-full border bg-white/80 text-gray-600 border-gray-200 flex items-center gap-1">
                  🎓 {course.level}
                </div>
              </div>

              <div className="px-6 pt-4 flex items-center gap-2 text-sm text-gray-500">
                <span className="text-orange-500">🕐</span>
                <span>{course.duration}</span>
                <span className="text-gray-300">•</span>
                <span>By {course.instructor}</span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-semibold text-[17px] leading-tight text-gray-900 mb-3 line-clamp-2">
                  {course.title}
                </h3>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
                      Price
                    </p>
                    <span className="text-2xl font-semibold text-gray-900">
                      {formatPrice(course.price)}
                    </span>
                  </div>
                  <button className="px-6 py-2.5 text-sm font-medium bg-gray-900 hover:bg-gray-700 text-white rounded-2xl transition-all duration-200">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
