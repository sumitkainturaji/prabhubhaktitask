'use client'

import { fetchFooter } from '@/lib/api'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ErrorState } from '../ui/ErrorState'
import { FiShoppingCart } from 'react-icons/fi'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [footerData, setFooterData] = useState<any>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchFooter()
        setFooterData(data)
      } catch (err) {
        setError(true)
      }
    }

    loadData()
  }, [])

  if (error) {
    return (
      <div className="text-center py-4">
        <ErrorState message="Failed to load navbar." />
      </div>
    )
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {footerData?.logo && (
            <Image
              src={footerData.logo}
              alt="PrabhuBhakti"
              width={32}
              height={32}
              className="opacity-90"
            />
          )}
          <span className="font-bold text-2xl tracking-tighter text-gray-900">
            PrabhuBhakti
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#courses"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Courses
          </Link>
          <Link
            href="#ebooks"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Ebooks
          </Link>
          <Link
            href="#webinars"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Webinars
          </Link>
          <Link
            href="#about"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            About
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-600 hover:text-gray-900">
            <FiShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
              2
            </span>
          </button>

          <Link
            href="/signin"
            className="px-6 py-2.5 bg-gray-900 hover:bg-black text-white text-sm rounded-full"
          >
            Sign In
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            ☰
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-6 py-6 flex flex-col gap-4">
            <Link href="#courses">Courses</Link>
            <Link href="#ebooks">Ebooks</Link>
            <Link href="#webinars">Webinars</Link>
            <Link href="#about">About</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
