'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { Category } from '@/lib/types'

const field = 'bg-sand border border-grain rounded px-3 py-1.5 font-sans text-sm text-walnut'

async function request(url: string, init: RequestInit): Promise<{ ok: boolean; error?: string; detached?: number }> {
  try {
    const res = await fetch(url, init)
    const data = (await res.json()) as { error?: string; detached?: number }
    return res.ok ? { ok: true, detached: data.detached } : { ok: false, error: data.error ?? 'Action impossible.' }
  } catch {
    return { ok: false, error: 'Action impossible. Vérifiez votre réseau.' }
  }
}

function CategoryRow({ category, count }: { category: Category; count: number }) {
  const router = useRouter()
  const [name, setName] = useState(category.name)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  async function save() {
    setBusy(true)
    setError('')
    setSaved(false)
    const r = await request(`/api/admin/categories/${category.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    setBusy(false)
    if (r.ok) {
      setSaved(true)
      router.refresh()
    } else setError(r.error ?? '')
  }

  async function remove() {
    const consequence =
      count > 0
        ? `Les ${count} meuble${count > 1 ? 's' : ''} de cette catégorie seront conservés, sans catégorie.`
        : 'Aucun meuble n’est concerné.'
    if (!window.confirm(`Supprimer la catégorie « ${category.name} » ? ${consequence}`)) return
    setBusy(true)
    setError('')
    const r = await request(`/api/admin/categories/${category.id}`, { method: 'DELETE' })
    setBusy(false)
    if (r.ok) router.refresh()
    else setError(r.error ?? '')
  }

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor={`cat-${category.id}`}>
          Nom de la catégorie
        </label>
        <input
          id={`cat-${category.id}`}
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
          className={`${field} w-56`}
        />
        <span className="font-sans text-xs text-iron/70 w-20">
          {count} meuble{count > 1 ? 's' : ''}
        </span>
        <Button size="sm" onClick={save} disabled={busy || name.trim() === category.name}>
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
        {saved && (
          <span role="status" className="font-sans text-xs text-teak">
            Enregistré
          </span>
        )}
        {error && (
          <span role="alert" className="font-sans text-xs text-[#8a2b1d]">
            {error}
          </span>
        )}
      </div>
    </li>
  )
}

interface Props {
  categories: Category[]
  counts: Record<string, number>
}

export default function CategoryManager({ categories, counts }: Props) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const r = await request('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    setBusy(false)
    if (r.ok) {
      setName('')
      router.refresh()
    } else setError(r.error ?? '')
  }

  return (
    <section className="max-w-2xl" aria-labelledby="categories-title">
      <h2 id="categories-title" className="text-xl font-bold">
        Catégories ({categories.length})
      </h2>
      <p className="mt-1 font-sans text-sm text-iron">
        Créez les catégories de votre catalogue, puis choisissez-en une pour chaque meuble.
      </p>

      <form onSubmit={onCreate} className="mt-4 flex flex-wrap items-start gap-3">
        <div>
          <label htmlFor="create-category-name" className="sr-only">
            Nom de la nouvelle catégorie
          </label>
          <input
            id="create-category-name"
            required
            maxLength={60}
            placeholder="Ex. Tables basses"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${field} w-64`}
          />
        </div>
        <Button type="submit" size="sm" disabled={busy}>
          Créer la catégorie
        </Button>
      </form>
      {error && (
        <p role="alert" className="mt-2 font-sans text-sm text-[#8a2b1d]">
          {error}
        </p>
      )}

      {categories.length > 0 && (
        <ul className="mt-4 divide-y divide-grain">
          {categories.map((c) => (
            <CategoryRow key={`${c.id}:${c.name}`} category={c} count={counts[c.id] ?? 0} />
          ))}
        </ul>
      )}
    </section>
  )
}
