'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'

export default function AdminLogin() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        router.refresh()
        return
      }
      const data = (await res.json()) as { error?: string }
      setError(data.error ?? 'Connexion impossible.')
    } catch {
      setError('Connexion impossible. Vérifiez votre réseau.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-content mx-auto px-gutter py-16">
      <form onSubmit={onSubmit} className="max-w-sm">
        <h1 className="text-2xl sm:text-3xl font-bold">Administration</h1>
        <label htmlFor="admin-password" className="block mt-8 font-sans text-sm text-slate">
          Mot de passe
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full bg-frost border border-line rounded px-3 py-2 font-sans text-sm"
        />
        {error && (
          <p role="alert" className="mt-3 font-sans text-sm text-[#8a2b1d]">
            {error}
          </p>
        )}
        <Button type="submit" className="mt-6" disabled={busy}>
          {busy ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>
    </div>
  )
}
