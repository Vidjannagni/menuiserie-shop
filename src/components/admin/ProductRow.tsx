'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { Category, Product } from '@/lib/types'
import ProductDetailsFields, { DetailsState, detailsFromProduct, detailsToPayload } from './ProductDetailsFields'

const field = 'w-full bg-paper border border-line rounded px-3 py-1.5 font-sans text-sm text-navy'

export default function ProductRow({ product, categories }: { product: Product; categories: Category[] }) {
  const router = useRouter()
  const [name, setName] = useState(product.name)
  const [price, setPrice] = useState(String(product.price))
  const [description, setDescription] = useState(product.description)
  const [featured, setFeatured] = useState(product.featured)
  const [details, setDetails] = useState<DetailsState>(detailsFromProduct(product))
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const dirty =
    name !== product.name ||
    Number(price) !== product.price ||
    description !== product.description ||
    featured !== product.featured ||
    JSON.stringify(detailsToPayload(details)) !== JSON.stringify(detailsToPayload(detailsFromProduct(product)))

  async function call(url: string, init: RequestInit): Promise<boolean> {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      const res = await fetch(url, init)
      if (res.ok) return true
      const data = (await res.json()) as { error?: string }
      setError(data.error ?? 'Action impossible.')
      return false
    } catch {
      setError('Action impossible. Vérifiez votre réseau.')
      return false
    } finally {
      setBusy(false)
    }
  }

  async function save() {
    const ok = await call(`/api/admin/products/${product.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price: Number(price), description, featured, ...detailsToPayload(details) }),
    })
    if (ok) {
      setMessage('Enregistré')
      router.refresh()
    }
  }

  async function remove() {
    if (!window.confirm(`Supprimer « ${product.name} » ? Ses photos seront supprimées aussi.`)) return
    const ok = await call(`/api/admin/products/${product.id}`, { method: 'DELETE' })
    if (ok) router.refresh()
  }

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/products/${product.id}`}
        className="relative w-20 h-24 shrink-0 rounded overflow-hidden bg-line/40"
        aria-label={`Voir ${product.name} sur le site`}
      >
        <Image src={product.images[0]} alt="" fill className="object-cover" sizes="80px" />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="sr-only" htmlFor={`name-${product.id}`}>
              Nom
            </label>
            <input
              id={`name-${product.id}`}
              value={name}
              maxLength={120}
              onChange={(e) => setName(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label className="sr-only" htmlFor={`price-${product.id}`}>
              Prix en FCFA
            </label>
            <input
              id={`price-${product.id}`}
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={field}
            />
          </div>
        </div>
        <label className="sr-only" htmlFor={`desc-${product.id}`}>
          Description
        </label>
        <textarea
          id={`desc-${product.id}`}
          rows={2}
          maxLength={2000}
          value={description}
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
          className={`${field} mt-3`}
        />

        <details className="mt-3 group">
          <summary className="cursor-pointer font-sans text-sm text-ocean underline underline-offset-4 w-fit">
            Catégorie et caractéristiques
            {product.categoryName ? ` (${product.categoryName})` : ''}
          </summary>
          <div className="mt-4 bg-frost border border-line rounded p-4">
            <ProductDetailsFields
              value={details}
              onChange={setDetails}
              categories={categories}
              idPrefix={`row-${product.id}`}
            />
          </div>
        </details>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <label className="flex items-center gap-2 font-sans text-sm text-slate">
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
            En avant sur l&apos;accueil
          </label>
          <Button size="sm" onClick={save} disabled={busy || !dirty}>
            Enregistrer
          </Button>
          <button
            type="button"
            onClick={remove}
            disabled={busy}
            className="font-sans text-xs text-[#8a2b1d] underline underline-offset-4 disabled:opacity-50"
          >
            Supprimer
          </button>
          {message && (
            <span role="status" className="font-sans text-xs text-ocean">
              {message}
            </span>
          )}
          {error && (
            <span role="alert" className="font-sans text-xs text-[#8a2b1d]">
              {error}
            </span>
          )}
        </div>
      </div>
    </li>
  )
}
