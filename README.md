# FNAFdle

A Wordle-style Five Nights at Freddy’s (FNAF) character guessing game built with React, Vite, TypeScript, and Tailwind CSS.

## Overview

FNAFdle challenges players to identify a secret animatronic or character from the Five Nights at Freddy's universe. By submitting guesses, players receive color-coded clues matching various attributes like appearance game, release year, species, and group, allowing them to narrow down the secret target.

## Features

* **Daily Challenge**: A new character chosen deterministically every day (local time) using LCG hashing.
* **Free Play Mode**: Endless practice mode to play with randomized secret characters.
* **Fluid 9-Column Grid Layout**: Responsive layout optimized to eliminate horizontal scrolling on desktop and tablets (screens $\ge 640\text{px}$).
* **Fandom Wiki Images**: Rich, high-quality images fetched locally via a custom Fandom API query script.
* **Local Storage Integration**: Saves current attempts, win states, and streaks so reload doesn't wipe progress.
* **Developer Controls Console**: Hidden debugging console allowing spoil reveals, free reset controls, and instant win cheating triggers.
* **Responsive Styling**: A glassmorphic TV terminal style with retro scanline overlays and 3D card flips.

## Tech Stack

* **Frontend Framework**: React 19
* **Bundler & Tooling**: Vite 8, TypeScript 6, tsx
* **Styling**: Tailwind CSS v4
* **Libraries**: Lucide React (Icons), Canvas Confetti (Confetti animations)

## Gameplay Rules

Players type a character name and submit their guess. Each attempt compares attributes in the table:

* 🟩 **Green**: Exact match.
* 🟧 **Orange / Yellow**: Partial match (e.g. release years differ by $\le 2$ years, both are animatronics, or role groups overlap).
* ⬛ **Gray / Dark Zinc**: Incorrect match.
* ⬆️/⬇️ **Helper Arrows**: Appear inside the Year cell directing whether the secret character was released earlier or later.

## Project Structure

```text
FNAFdle/
├── scripts/
│   └── fetch-fandom-images.ts     # Fandom MediaWiki API image sync helper
├── src/
│   ├── components/
│   │   ├── AttributeCell.tsx      # Renders single grid attribute with animation
│   │   ├── CharacterAvatar.tsx    # Styled image thumbnail & initials fallback
│   │   ├── CharacterSearch.tsx    # Autocomplete input field & navigations
│   │   ├── Footer.tsx             # Disclaimers and credits
│   │   ├── GameHeader.tsx         # Title and mode selectors
│   │   ├── GameResultCard.tsx     # Victory card and share clipboard triggers
│   │   ├── GuessGrid.tsx          # Wrapper managing guess list layout
│   │   ├── GuessRow.tsx           # Maps character attributes into grid
│   │   └── Legend.tsx             # Color semantic indicators
│   ├── data/
│   │   ├── characters.ts          # Baseline local character dataset
│   │   └── characters.with-images.ts # Local dataset with fetched image URLs
│   ├── types/
│   │   └── character.ts           # TypeScript type definitions
│   ├── utils/
│   │   ├── compareCharacters.ts   # Attribute matching logic
│   │   └── dailyCharacter.ts      # Daily selection calendar hashes
│   ├── App.tsx                    # Main state orchestrator
│   ├── index.css                  # Tailwind imports and CRT TV overlay animations
│   └── main.tsx                   # DOM rendering anchor
├── index.html                     # HTML page template
├── package.json                   # Configurations and scripts
└── tsconfig.json                  # Compiler boundaries
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Fetch/Update Fandom Wiki Images
```bash
npm run fetch:fandom-images
```
*Note: This script queries the Fandom Wiki API locally, caching image URLs into `src/data/characters.with-images.ts`.*

### 3. Run local server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

## Image Sources

* Images used in this game can be automatically synced using the Fandom MediaWiki API.
* The application does **not** perform visual screen-scraping or browser automation (like Selenium/Puppeteer).
* Image resources are loaded directly from the wiki CDN. No image files are downloaded locally or redistributing assets.
* Before publishing or using this project commercially, please verify all appropriate licensing rules for Wikia/Fandom assets.

## Disclaimer

This is a fan-made, non-commercial educational portfolio project. Five Nights at Freddy’s, all characters, and wiki assets belong to Scott Cawthon and their respective owners.
