# Luxmed Monitoring Bot

A Telegram-first prototype for monitoring Luxmed appointment availability.

## Features

- Telegram bot with `/start`, `/ping`, `/help`, and placeholder monitor commands
- Placeholder services for monitoring, Luxmed scraping, and background scheduling
- Simple test coverage for the command responses

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment file and set your Telegram bot token:
   ```bash
   cp .env.example .env
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run build` - compile TypeScript to `dist/`
- `npm test` - run the test suite
- `npm run start` - start the compiled app
