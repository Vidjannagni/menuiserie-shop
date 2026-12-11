'use client'

import Image from 'next/image'
import { useState } from 'react'
import clsx from 'clsx'

interface ProductGalleryProps {
  images: string[]
  name: string
}

// Photo principale et miniatures cliquables quand il y a plusieurs photos
export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [current, setCurrent] = useState(0)

  return (
    <div>
      <div className="relative aspect-[4/5] bg-frost border border-line rounded overflow-hidden">
        <Image
          src={images[current]}
          alt={images.length > 1 ? `${name}, photo ${current + 1} sur ${images.length}` : name}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Voir la photo ${i + 1}`}
                aria-current={i === current}
                className={clsx(
                  'relative block w-16 h-20 rounded overflow-hidden border-2',
                  i === current ? 'border-blue' : 'border-transparent opacity-70 hover:opacity-100'
                )}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="64px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
