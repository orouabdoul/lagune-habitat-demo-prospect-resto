import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { neighborhoodById } from './src/config/neighborhoods'
import { properties } from './src/config/properties'
import { site } from './src/config/site'

// VITE_ROUTER=hash → build autonome (aperçu hors Netlify) avec chemins relatifs.
const hash = process.env.VITE_ROUTER === 'hash'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * APERÇUS WHATSAPP PAR BIEN
 * Après le build, crée dist/biens/<REF>/index.html : la même application,
 * mais avec titre, description et image propres au bien. Quand un lien de fiche
 * est partagé sur WhatsApp ou Facebook, l'aperçu montre la photo, le titre et le prix.
 * L'adresse du site vient de site.url (src/config/site.ts), ou des variables URL / SITE_URL :
 * les images d'aperçu doivent être en adresse complète.
 */
function sharePreviews(): Plugin {
  let outDir = 'dist'
  let publicDir = 'public'
  return {
    name: 'lagune-share-previews',
    apply: 'build',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir)
      publicDir = c.publicDir
    },
    closeBundle() {
      if (hash) return
      const base = (process.env.URL || process.env.SITE_URL || site.url || '').replace(/\/$/, '')
      const shellPath = path.join(outDir, 'index.html')
      if (!fs.existsSync(shellPath)) return
      let shell = fs.readFileSync(shellPath, 'utf8')
      if (base) {
        shell = shell.replace('content="/og-image.jpg"', `content="${base}/og-image.jpg"`)
        fs.writeFileSync(shellPath, shell)
      }
      const fmt = new Intl.NumberFormat('fr-FR')
      for (const p of properties) {
        const hood = neighborhoodById[p.neighborhood]
        const period = p.pricePeriod === 'mois' ? ' / mois' : p.pricePeriod === 'nuit' ? ' / nuit' : ''
        const price = `${fmt.format(p.price)} FCFA${period}`
        const facts = [
          p.bedrooms && p.kind !== 'bureau' ? `${p.bedrooms} ch.` : '',
          p.surface ? `${p.surface} m²` : p.landSurface ? `${p.landSurface} m²` : '',
        ].filter(Boolean)
        const place = hood.name === hood.city ? hood.name : `${hood.name}, ${hood.city}`
        const title = `${p.title.fr} · ${price}`
        const desc = `${place}${facts.length ? ' · ' + facts.join(' · ') : ''} · Réf. ${p.ref}. Démo Lagune Habitat (agence fictive).`
        const image = fs.existsSync(path.join(publicDir, 'og', `${p.ref}.jpg`)) ? `/og/${p.ref}.jpg` : '/og-image.jpg'
        const url = `${base}/biens/${p.ref}`
        const html = shell
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
          .replace(/(<meta property="og:image" content=")[^"]*/, `$1${base}${image}`)
          .replace('<meta property="og:type" content="website" />', `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${esc(url)}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`)
        const dir = path.join(outDir, 'biens', p.ref)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), html)
      }
      console.log(`✓ ${properties.length} aperçus de partage${base ? '' : ' (définissez URL ou SITE_URL pour des images en adresse complète)'}`)
    },
  }
}

export default defineConfig({
  base: hash ? './' : '/',
  plugins: [react(), tailwindcss(), sharePreviews()],
  build: { target: 'es2020', cssCodeSplit: true },
})
