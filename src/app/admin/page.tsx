import type { Metadata } from 'next'
import AdminLogin from '@/components/admin/AdminLogin'
import AdminPanel from '@/components/admin/AdminPanel'
import { adminEnabled, isAdmin } from '@/lib/auth'
import { listCategories, listProducts } from '@/lib/catalog'
import { getSettings } from '@/lib/settings'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Administration',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  if (!adminEnabled()) {
    return (
      <div className="max-w-content mx-auto px-gutter py-16 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold">Administration non configurée</h1>
        <p className="mt-4 text-slate leading-body">
          Choisissez un mot de passe et ajoutez-le dans un fichier <code>.env.local</code> à la
          racine du projet :
        </p>
        <pre className="mt-4 bg-frost border border-line rounded p-4 text-sm overflow-x-auto">ADMIN_PASSWORD=votre-mot-de-passe</pre>
        <p className="mt-4 text-slate leading-body">
          Redémarrez ensuite le serveur (<code>npm run dev</code>) et rechargez cette page.
        </p>
      </div>
    )
  }

  if (!isAdmin()) return <AdminLogin />

  const [products, categories, settings] = await Promise.all([
    listProducts(),
    listCategories(),
    getSettings(),
  ])
  return <AdminPanel products={products} categories={categories} settings={settings} />
}
