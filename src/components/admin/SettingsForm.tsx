'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { Settings } from '@/lib/types'

const field = 'w-full bg-paper border border-line rounded px-3 py-2 font-sans text-sm text-navy'

export default function SettingsForm({ settings }: { settings: Settings }) {
  const router = useRouter()
  const [values, setValues] = useState(settings)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const set = (key: keyof Settings) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [key]: e.target.value })
    setSaved(false)
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    setSaved(false)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = (await res.json()) as { error?: string; settings?: Settings }
      if (!res.ok) setError(data.error ?? 'Enregistrement impossible.')
      else {
        if (data.settings) setValues(data.settings)
        setSaved(true)
        router.refresh()
      }
    } catch {
      setError('Enregistrement impossible. Vérifiez votre réseau.')
    }
    setBusy(false)
  }

  return (
    <section aria-labelledby="settings-title">
      <h2 id="settings-title" className="text-xl font-bold">
        Coordonnées de l&apos;atelier
      </h2>
      <p className="mt-2 text-slate text-sm max-w-prose">
        Elles apparaissent dans le pied de page du site. Le numéro WhatsApp reçoit les commandes du
        panier.
      </p>

      <form onSubmit={submit} className="mt-5 grid gap-4 max-w-2xl sm:grid-cols-2">
        <div>
          <label htmlFor="set-whatsapp" className="block font-sans text-sm font-medium text-navy mb-1">
            Numéro WhatsApp
          </label>
          <input
            id="set-whatsapp"
            type="tel"
            inputMode="tel"
            required
            value={values.whatsapp}
            onChange={set('whatsapp')}
            placeholder="+229 01 90 10 19 02"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="set-phone" className="block font-sans text-sm font-medium text-navy mb-1">
            Téléphone <span className="font-normal text-slate/80">(si différent)</span>
          </label>
          <input
            id="set-phone"
            type="tel"
            inputMode="tel"
            value={values.phone}
            onChange={set('phone')}
            placeholder="Laisser vide pour afficher le numéro WhatsApp"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="set-email" className="block font-sans text-sm font-medium text-navy mb-1">
            E-mail <span className="font-normal text-slate/80">(facultatif)</span>
          </label>
          <input
            id="set-email"
            type="email"
            maxLength={120}
            value={values.email}
            onChange={set('email')}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="set-location" className="block font-sans text-sm font-medium text-navy mb-1">
            Lieu de l&apos;atelier
          </label>
          <input
            id="set-location"
            maxLength={120}
            value={values.location}
            onChange={set('location')}
            placeholder="Ville, quartier, Bénin"
            className={field}
          />
        </div>

        <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={busy}>
            {busy ? 'Enregistrement…' : 'Enregistrer les coordonnées'}
          </Button>
          {saved && (
            <span role="status" className="font-sans text-sm text-ocean">
              Enregistré
            </span>
          )}
          {error && (
            <span role="alert" className="font-sans text-sm text-[#8a2b1d]">
              {error}
            </span>
          )}
        </div>
      </form>
    </section>
  )
}
