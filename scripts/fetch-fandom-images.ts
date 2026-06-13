import { writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { characters } from '../src/data/characters'
import type { Character } from '../src/types/character'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Sleep helper to avoid hitting Fandom Wiki API rate limits
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function fetchImages() {
  console.log('🏁 Starting image URL fetch from Fandom Wiki API...')
  const updatedCharacters: Character[] = []

  for (const character of characters) {
    const title = character.wikiTitle || character.name
    console.log(`🔍 Querying image for "${character.name}" (Wiki Page: "${title}")...`)

    const apiUrl = `https://freddy-fazbears-pizza.fandom.com/api.php?action=query&prop=pageimages|info&titles=${encodeURIComponent(
      title
    )}&piprop=thumbnail|original&pithumbsize=600&inprop=url&format=json`

    try {
      const response = await fetch(apiUrl)
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }

      const data = (await response.json()) as any
      const pages = data.query?.pages

      if (pages) {
        const pageId = Object.keys(pages)[0]
        const page = pages[pageId]

        // Check if page exists (pageId "-1" represents page not found)
        if (page && pageId !== '-1') {
          // Prioritize original (full size) over thumbnail image
          const imageUrl = page.original?.source || page.thumbnail?.source
          const pageUrl = page.fullurl

          if (imageUrl) {
            updatedCharacters.push({
              ...character,
              image: imageUrl,
              imageSource: 'Fandom Wiki / Freddy Fazbear\'s Pizza Wiki',
              imagePageUrl: pageUrl,
            })
            console.log(`✅ Found image for "${character.name}"`)
          } else {
            updatedCharacters.push(character)
            console.warn(`⚠️ Warning: Page found but no image metadata returned for "${character.name}"`)
          }
        } else {
          updatedCharacters.push(character)
          console.warn(`❌ Error: Page "${title}" not found on the wiki for "${character.name}"`)
        }
      } else {
        updatedCharacters.push(character)
        console.warn(`❌ Error: Invalid JSON response layout for "${character.name}"`)
      }
    } catch (error: any) {
      updatedCharacters.push(character)
      console.error(`❌ Error fetching data for "${character.name}":`, error?.message || error)
    }

    // Delay to respect rate limiting (400ms)
    await sleep(400)
  }

  // Generate clean TypeScript output code
  const outputCode = `import type { Character } from '../types/character'

export const characters: Character[] = ${JSON.stringify(updatedCharacters, null, 2)}
`

  const outputPath = join(__dirname, '../src/data/characters.with-images.ts')
  try {
    writeFileSync(outputPath, outputCode, 'utf8')
    console.log(`\n🎉 Process complete! Saved new dataset to: ${outputPath}`)
    console.log(`📝 Total characters processed: ${updatedCharacters.length}`)
    const countWithImages = updatedCharacters.filter((c) => c.image).length
    console.log(`🖼️ Characters with images found: ${countWithImages}`)
  } catch (err) {
    console.error('❌ Failed to write characters.with-images.ts output file:', err)
  }
}

fetchImages()
