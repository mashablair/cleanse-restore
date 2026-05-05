# 30-Day Cleanse & Restore

A guided wellness web application for women 30+ doing a gentle quarterly detox using the doTERRA Cleanse & Restore Kit. Built with Angular, Firebase, and Cloudinary.

## Features

- **Public Landing Page** — Marketing page with hero, phases, features, steps, FAQ preview, and CTA sections
- **Auth** — Email/password registration and login via Firebase Authentication
- **Onboarding Flow** — 3-step wizard: choose start date → confirm products → lifestyle baseline
- **Dashboard** — Daily product checklist, lifestyle tracking (sleep, sugar, movement, mood, energy), phase info, and 7-day progress chart
- **FAQ Page** — Accordion-style support page with common questions
- **Sample Schedule** — Read-only 30-day view of all phases and daily products

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 20 (standalone components) |
| Language | TypeScript |
| Styling | Pure CSS with design system variables |
| Auth | Firebase Authentication (email/password) |
| Database | Cloud Firestore |
| Images | Cloudinary (placeholder URLs; plug in your keys) |
| Testing | Karma + Jasmine |

## Project Structure

```
src/app/
├── components/          # Shared UI components
│   ├── accordion/       # Reusable accordion
│   ├── footer/          # Site footer
│   └── header/          # Site header with nav
├── guards/              # Route guards (auth)
├── models/              # TypeScript interfaces + static data
│   ├── detox-data.ts    # Products, phases, FAQ, utility functions
│   ├── detox-plan.model.ts  # DetoxPlan, DailyEntry, PhaseInfo interfaces
│   └── user.model.ts    # UserProfile interface
├── pages/               # Route components
│   ├── auth/            # Signup + Login
│   ├── dashboard/       # Main authenticated dashboard
│   ├── faq/             # FAQ page
│   ├── landing/         # Public marketing landing page
│   ├── onboarding/      # 3-step onboarding wizard
│   └── schedule/        # Sample 30-day schedule view
├── services/            # Domain services
│   ├── auth.service.ts  # Firebase auth wrapper
│   └── detox-plan.service.ts  # Firestore plan + tracking
├── app.config.ts        # App providers (Firebase, routing)
├── app.routes.ts        # Route definitions
└── app.ts               # Root component
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- Angular CLI (`npm install -g @angular/cli`)
- A Firebase project with Authentication and Firestore enabled
- (Optional) A Cloudinary account for image hosting

### 1. Install Dependencies

```bash
cd cleanse-restore
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Email/Password** authentication
3. Create a **Cloud Firestore** database
4. Copy your Firebase config and update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'your-project.firebaseapp.com',
    projectId: 'your-project-id',
    storageBucket: 'your-project.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID'
  },
  cloudinary: {
    cloudName: 'YOUR_CLOUD_NAME',
    folder: 'cleanse-restore'
  }
};
```

### 3. Configure Cloudinary (Optional)

Update the `cloudinary` section in the environment file with your Cloudinary cloud name. Image URLs in the templates use placeholder Cloudinary URLs — replace them with your actual uploaded image URLs.

### 4. Run the App

```bash
ng serve
```

Navigate to `http://localhost:4200/`.

### 5. Run Tests

```bash
ng test
```

## Firestore Data Model

```
users/{userId}                          → UserProfile
users/{userId}/plans/{planId}           → DetoxPlan
users/{userId}/plans/{planId}/entries/{date}  → DailyEntry
```

### Firestore Security Rules (recommended)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Design System

CSS variables are defined in `src/styles.css`:

- `--color-primary: #2f9f77` — calm green
- `--color-primary-soft: #d6f0e5` — light green surfaces
- `--color-accent: #f1c6e7` — soft pink accent
- `--color-bg: #f7faf8` — page background
- `--font-display: 'Playfair Display'` — headings
- `--font-body: 'Inter'` — body text

## Known Limitations (v1)

- **No push notifications** — daily reminders are visual only (dashboard checklist)
- **No offline support** — requires internet connection for Firestore
- **No password reset flow** — can be added via Firebase's `sendPasswordResetEmail`
- **Progress chart is basic** — CSS bar chart; could upgrade to a chart library
- **No quarterly reset scheduling** — placeholder for future feature
- **Images are placeholders** — replace Cloudinary URLs with actual wellness imagery
- **No email verification** — can be added via Firebase's `sendEmailVerification`

## Future Enhancements

- Push notification reminders
- Email verification + password reset
- Quarterly cleanse scheduling with calendar integration
- Richer analytics and progress summaries
- Community/social features
- Export tracking data as PDF
- Dark mode support

## License

Private project — not for redistribution.
