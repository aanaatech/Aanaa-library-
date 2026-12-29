# Aanaa Library

React + Vite + Firebase learning and examination platform for Ethiopian students in Grades 9–12.

## Current foundation
- React 19, Vite and React Router
- Firebase Authentication (email/password and Google sign-in)
- Firestore user profiles with student-role defaults
- Protected student dashboard route
- Firebase Storage and Firestore starter security rules
- Responsive student-first landing page and subject catalogue
- Environment-based configuration; no credentials committed

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Firebase Web App configuration.
4. Run `npm run dev`.
5. Build with `npm run build`.

## Firebase setup
1. Create a Firebase project and register a Web App.
2. Enable Email/Password and Google providers in Firebase Authentication.
3. Create a Cloud Firestore database and enable Firebase Storage.
4. Put the Web App configuration in `.env.local`.
5. Deploy the included rules with the Firebase CLI: `firebase deploy --only firestore:rules,storage`.

VITE-prefixed values are public client settings, not secrets. Never place Firebase Admin credentials, service-account JSON, payment secrets, or privileged keys in frontend code.

## Security notes
- Firestore user creation is limited to the authenticated user and the initial student role. Users cannot change their own role through the starter rules.
- Administrator access relies on a trusted Firebase custom claim (`admin: true`); assign it only from a secure Admin SDK environment.
- The library Storage path is readable to signed-in users and writable only by admins.
- Per-user uploads are limited to 5 MB and image/PDF content types.
- These are starter rules. Review them against the final data model before production and test with the Firebase Emulator Suite.
- Verify mobile-money callbacks on a trusted server before granting premium access.

## Planned modules
1. Grade/subject library and secure PDF resources
2. Entrance exam practice, scoring and results
3. Premium access and verified mobile-money payments
4. Admin content and user management
5. Aanaa AI learning assistant

## Status
Phase 1 foundation and authentication wiring are committed. Live sign-in requires Firebase project configuration and deployment of the security rules.