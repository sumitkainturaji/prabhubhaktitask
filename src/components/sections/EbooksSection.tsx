import Image from 'next/image'
import { fetchEbooks } from '@/lib/api'
import { ErrorState, EmptyState } from '@/components/ui/ErrorState'

export async function EbooksSection() {
  let ebooks

  try {
    ebooks = await fetchEbooks()
  } catch (error) {
    console.error('Failed to fetch ebooks:', error)
    return (
      <section id="ebooks" className="bg-white py-16">
        <ErrorState message="Failed to load ebooks." />
      </section>
    )
  }

  if (!ebooks || ebooks.length === 0) {
    return (
      <section id="ebooks" className="bg-white py-16">
        <EmptyState label="No ebooks available at the moment." />
      </section>
    )
  }

  const displayedEbooks = ebooks.slice(0, 4)

  return (
    <section id="ebooks" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Featured Ebooks
        </h2>
        <p className="mt-3 text-lg text-gray-600 max-w-2xl">
          Deepen your knowledge with our collection of digital books written by
          experts.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {displayedEbooks.map((ebook) => (
            <div
              key={ebook.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-[260px] sm:h-[300px] lg:h-[340px] overflow-hidden bg-gray-100 rounded-t-3xl">
                <Image
                  src={ebook.thumbnail}
                  alt={ebook.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col bg-white rounded-b-3xl">
                <h3 className="font-bold text-[17px] leading-tight text-gray-900 mb-1 line-clamp-2">
                  {ebook.title}
                </h3>
                <p className="text-sm text-gray-500 mb-7">{ebook.author}</p>

                <div className="mt-auto flex items-center justify-between">
                  <div className="text-2xl font-semibold text-orange-600">
                    ₹{ebook.price}
                  </div>
                  <button className="w-9 h-9 flex items-center justify-center bg-orange-50 hover:bg-orange-100 text-orange-600 rounded-2xl transition-all duration-200 hover:scale-110">
                    🛒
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
