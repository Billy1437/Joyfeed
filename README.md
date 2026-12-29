# Joyfeed

Joyfeed is a React Native photo feed with one active post per person. A new photo replaces the last one, and each post leaves the feed after 24 hours.

[Try the browser demo](https://rawcdn.githack.com/Billy1437/Joyfeed/a61fdd5efe80406b1a5692e03fcd6447da2d0f61/docs/preview/index.html) · [Read the feed logic](./src/app/hooks/usePosts.tsx) · [Run the mobile app](#getting-started)

![Login and feed previews with sample Bagan artwork](./docs/joyfeed.jpg)

*UI previews rendered from the app components with sample data. The [browser demo](./docs/preview) simulates posting, replacement and expiry without a Supabase account. You can also open `docs/preview/index.html` locally.*

## How the feed works

- **Publish** — The app deactivates the author's existing post, uploads the new image and records an expiry time 24 hours ahead.
- **Read** — The feed requests active posts whose expiry time is still in the future, newest first.
- **Expire** — Expired posts are filtered out when the feed loads. This does not delete stored images.

The sample artwork comes from [Lil-Gen](https://github.com/Billy1437/Lil-Gen-Text-To-Image-Generator).

## Features

- **Ephemeral Posts** — Share photos with optional descriptions that auto-expire after 24 hours
- **Authentication** — Email/password sign up & sign in via Supabase Auth
- **Onboarding** — New users set up their name, username, and profile image
- **Image Upload** — Take a photo or pick from your library, with a preview before posting
- **User Profiles** — Profile images and usernames displayed on each post

## Tech Stack

| Layer        | Technology                              |
| ------------ | --------------------------------------- |
| Framework    | [Expo](https://expo.dev) (SDK 55)       |
| Navigation   | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based) |
| Backend      | [Supabase](https://supabase.com) (Auth, Database, Storage) |
| Language     | TypeScript                              |
| UI           | React Native core components            |

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Auth screens (login, signup, onboarding)
│   ├── (tabs)/          # Main app tabs (feed, profile, settings)
│   ├── hooks/           # Custom hooks (usePosts)
│   ├── _layout.tsx      # Root layout with auth routing
│   └── index.tsx        # Entry redirect
├── context/
│   └── AuthContext.tsx   # Auth state management
└── lib/
    ├── supabase/
    │   ├── client.ts     # Supabase client init
    │   └── storage.ts    # Image upload helpers
    └── datehelper.tsx    # Date utilities
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- A [Supabase](https://supabase.com) project with:
  - `profiles` table (id, name, username, profile_image_uri, onboarding_completed)
  - `posts` table (id, user_id, image_url, description, created_at, expires_at, is_active)
  - Storage buckets: `profiles`, `posts`

### Installation

```bash
# Clone the repo
git clone https://github.com/Billy1437/Joyfeed.git
cd Joyfeed

# Install dependencies
npm install

# Add your Supabase credentials
# Create/update src/lib/supabase/client.ts with your project URL and anon key

# Run on iOS
npx expo run:ios

# Or run on Android
npx expo run:android
```

## License

This project is for learning purposes.
