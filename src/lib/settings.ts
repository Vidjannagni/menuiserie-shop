// Coordonnées de l'atelier — côté serveur uniquement. Fichier : data/settings.json
import path from 'path'
import { readJson, serialize, writeJson } from './catalog'
import { Settings } from './types'

const SETTINGS_FILE = path.join(process.cwd(), 'data', 'settings.json')

export const defaultSettings: Settings = {
  whatsapp: '+2290190101902',
  phone: '',
  email: '',
  location: 'Bénin',
}

export async function getSettings(): Promise<Settings> {
  const stored = await readJson<Partial<Settings>>(SETTINGS_FILE, defaultSettings)
  return { ...defaultSettings, ...stored }
}

export function updateSettings(next: Settings): Promise<Settings> {
  return serialize(async () => {
    await writeJson(SETTINGS_FILE, next)
    return next
  })
}
