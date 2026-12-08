# DnD Character Sheet

A digital character sheet for Dungeons & Dragons, built with React, TypeScript, Jotai and Material UI.

The application runs entirely in the browser. Character data and application preferences are stored locally in IndexedDB; no account or backend is required.

The application is optimized for the Surface Pro 10 tablet and similar screen sizes, but it also works well on phones and desktop computers.

The character sheet implements only a minimal set of D&D rules. If other people start using and enjoying the app, I may consider adding stricter rules enforcement. However, I personally like house rules and prefer keeping the app flexible rather than enforcing every official rule.

**[Live Demo](https://alfonszelicko.github.io/dnd-character-sheet/)**

<div align="center">
  <img src="dev-utils/screen.jpg" alt="Screenshot" width="50%">
</div>

## Features

The application is organized into the following tabs:

### Character Preview

A compact overview of the character, including core statistics, ability scores, skills, saving throws and notes. It is intended as a quick reference during play.

### Character

Manage the character's identity and core details, ability scores, hit points, proficiencies and other character information. The tab also contains roleplaying details such as personality traits, ideals, bonds and flaws.

### Inventory

Manage backpack items, quick-slot items, coins and weapons. Weapons are maintained in a separate list and can be selected for display in Character Preview.

### Spells

Browse the built-in spell list and add spells to the character. Mark spells as prepared, track spell slots (including Pact Magic), and view spell attack and save DC values. The tab also provides controls for short and long rests.

### Creatures

Keep track of creatures associated with the character. Creature entries include their portraits and combat statistics, such as ability scores, hit points, AC, initiative, proficiency bonus and speed.

### Options

Configure application preferences, customize or reset the application colors, and choose which weapons appear in Character Preview. Character data and application settings can also be exported and imported.

## Data Storage and Privacy

All character data and application preferences are stored locally in the browser using IndexedDB. The application does not send this data to a server.

The export options provide two backup formats:

- **Full backup** — includes character data and application preferences.
- **Character-only export** — includes character data but excludes application preferences.

Importing a backup does not overwrite the current application preferences. Older flat JSON exports and versioned backups are supported.

On the first launch, you can start with the sample character (`public/demo-character.json`) or create a blank sheet. Existing character data and preferences are not overwritten.

## Spell Data

Spell data is generated from the [5e-Tools](https://github.com/5etools-mirror-3/5etools-src) project.

To synchronize the spell data, run:

```bash
pnpm sync:spells
```

For a full synchronization, including complete spell records, run:

```bash
pnpm sync:spells:full
```

Generated spell files are stored in `src/data/spells/`. Do not edit these generated files manually.

## Technology Stack

- React
- TypeScript
- Vite
- Jotai
- Material UI
- IndexedDB for persistent browser storage
- Vitest for testing

## Project Setup

### Requirements

- Node.js 20.19+ or 22.12+
- pnpm 10.23.0

### Install dependencies

```bash
pnpm install
```

### Start the development server

```bash
pnpm dev
```

### Build the application

```bash
pnpm build
```

The production build is generated in `dist/`. The build can also be loaded as an unpacked Chrome extension.

## Tests

Run the test suite in watch mode:

```bash
pnpm test
```

Run the test suite once:

```bash
pnpm test:run
```

Run tests related to changed files:

```bash
pnpm test:changed
```

The changed-files mode uses Vitest's dependency cache. The first run performs a full test run. It requires Node.js 22.15 or newer; Git is not required.

Component tests are located next to their components. Broader tests are stored in `tests/`.

## Development Notes

Persistent data is managed through Jotai atoms and the IndexedDB storage adapter in `src/features/indexedDbStorage.ts`.

Character data and application preferences use separate key namespaces. Character data migrations and the schema version are maintained in `src/features/characterData.ts`; default values are handled by `src/features/storedDefaults.ts`.

The application version is read from `package.json` through Vite's `__APP_VERSION__` definition.

When changing persistent data structures, keep migrations and import compatibility in mind and update the related tests.

## Roadmap

- Configurable character sheet layouts using XML.
- Further improvements to character details and abilities.
- More advanced inventory and equipment handling.
- Possible desktop version using Electron.
- Possible Chrome extension synchronization.
- MCP server integration.