import { MEDIA_NAME, readImage } from '@/lib/catalog'

export const runtime = 'nodejs'

const TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
}

// Sert les photos téléversées depuis data/uploads/ (le dossier public n'est pas relu en production)
export async function GET(_req: Request, { params }: { params: { name: string } }) {
  if (!MEDIA_NAME.test(params.name)) return new Response('Introuvable', { status: 404 })
  const buf = await readImage(params.name)
  if (!buf) return new Response('Introuvable', { status: 404 })
  const ext = params.name.split('.')[1]
  return new Response(new Uint8Array(buf), {
    headers: {
      'Content-Type': TYPES[ext],
      // Le nom du fichier est aléatoire et ne change jamais de contenu
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
