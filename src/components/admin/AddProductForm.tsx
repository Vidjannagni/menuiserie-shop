'use client'

import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ImagePlus, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { MAX_IMAGES, MAX_IMAGE_MB } from '@/lib/limits'
import { Category } from '@/lib/types'
import ProductDetailsFields, { DetailsState, detailsToPayload, emptyDetails } from './ProductDetailsFields'

const field =
  'mt-1 w-full bg-frost border border-line rounded px-3 py-2 font-sans text-sm text-navy'

export default function AddProductForm({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const fileInput = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [featured, setFeatured] = useState(false)
  const [details, setDetails] = useState<DetailsState>(emptyDetails())
  const [error, setError] = useState('')
  const [done, setDone] = useState('')
  const [busy, setBusy] = useState(false)

  // Aperçus des photos choisies, libérés quand la liste change
  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files])
  useEffect(() => () => previews.forEach((u) => URL.revokeObjectURL(u)), [previews])

  function onPick(e: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? [])
    e.target.value = '' // permet de re-choisir le même fichier après l'avoir retiré
    setDone('')
    setFiles((prev) => [...prev, ...picked].slice(0, MAX_IMAGES))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setDone('')
    if (files.length === 0) {
      setError('Ajoutez au moins une photo.')
      return
    }
    setBusy(true)
    try {
      const fd = new FormData()
      fd.append('name', name)
      fd.append('price', price)
      fd.append('description', description)
      fd.append('featured', String(featured))
      fd.append('details', JSON.stringify(detailsToPayload(details)))
      files.forEach((f) => fd.append('images', f))
      const res = await fetch('/api/admin/products', { method: 'POST', body: fd })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        setError(data.error ?? "Impossible d'ajouter le meuble.")
        return
      }
      setDone(`« ${name} » est en ligne.`)
      setName('')
      setPrice('')
      setDescription('')
      setFeatured(false)
      // On garde la catégorie choisie pour enchaîner plusieurs meubles de la même catégorie
      setDetails({ ...emptyDetails(), category: details.category })
      setFiles([])
      router.refresh()
    } catch {
      setError("Impossible d'ajouter le meuble. Vérifiez votre réseau.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-frost border border-line rounded p-6 max-w-2xl">
      <h2 className="font-display text-lg font-bold">Ajouter un meuble</h2>

      <div className="mt-5">
        <p className="font-sans text-sm text-slate">
          Photos <span className="text-slate/80">(JPG, PNG ou WebP, {MAX_IMAGE_MB} Mo max, {MAX_IMAGES} photos max)</span>
        </p>
        <ul className="mt-2 flex flex-wrap gap-3">
          {previews.map((src, i) => (
            <li key={src} className="relative w-24 h-24 rounded overflow-hidden bg-line/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
              {i === 0 && (
                <span className="absolute bottom-0 inset-x-0 bg-navy/70 text-white text-2xs text-center py-0.5">
                  Photo principale
                </span>
              )}
              <button
                type="button"
                onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                className="absolute top-1 right-1 bg-navy/80 text-white rounded p-0.5"
                aria-label={`Retirer la photo ${i + 1}`}
              >
                <X size={14} />
              </button>
            </li>
          ))}
          {files.length < MAX_IMAGES && (
            <li>
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="w-24 h-24 rounded border border-dashed border-blue text-ocean flex flex-col items-center justify-center gap-1 font-sans text-xs hover:bg-line/30"
              >
                <ImagePlus size={20} aria-hidden="true" />
                Ajouter
              </button>
            </li>
          )}
        </ul>
        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={onPick}
          className="sr-only"
          tabIndex={-1}
          aria-label="Choisir des photos"
        />
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="new-name" className="font-sans text-sm text-slate">
            Nom du meuble
          </label>
          <input
            id="new-name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="new-price" className="font-sans text-sm text-slate">
            Prix (FCFA)
          </label>
          <input
            id="new-price"
            required
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={field}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="new-description" className="font-sans text-sm text-slate">
          Description <span className="text-slate/80">(facultative)</span>
        </label>
        <textarea
          id="new-description"
          rows={3}
          maxLength={2000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={field}
        />
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <ProductDetailsFields
          value={details}
          onChange={setDetails}
          categories={categories}
          idPrefix="new"
        />
      </div>

      <label className="mt-6 flex items-center gap-2 font-sans text-sm text-slate">
        <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
        Mettre en avant sur la page d&apos;accueil
      </label>

      {error && (
        <p role="alert" className="mt-4 font-sans text-sm text-[#8a2b1d]">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="mt-4 font-sans text-sm text-ocean">
          {done}
        </p>
      )}

      <Button type="submit" className="mt-6" disabled={busy}>
        {busy ? 'Ajout en cours…' : 'Ajouter le meuble'}
      </Button>
    </form>
  )
}
