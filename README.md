# Noteboard

A simple sticky-notes app built with React + TypeScript. Plain UI baseline for testing [Taste Skill](https://www.tasteskill.dev/) redesigns.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Features

- Add notes with text and color (yellow, pink, blue, green)
- Filter notes by color
- Delete notes
- Notes persist in `localStorage`

## Test Taste Skill

1. Install the skill:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

2. Open this project in Cursor and prompt:

> Redesign this Noteboard app with Taste Skill. Audit the UI, improve typography, spacing, colors, motion, and add dark mode.

For an audit-first workflow, install `redesign-existing-projects` instead:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "redesign-existing-projects"
```

## Build

```bash
npm run build
```
