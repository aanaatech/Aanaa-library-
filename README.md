# Aanaa Library

React + Vite + Firebase learning and examination platform for Ethiopian students in Grades 9–12.

## Foundation
- React 19, Vite and React Router
- Firebase client initialization for Authentication, Firestore and Storage
- Responsive student-first learning interface
- Landing page, sign-in placeholder and student workspace shell
- Environment-based configuration; no credentials committed

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in your Firebase Web App configuration.
4. Run `npm run dev`.
5. Build with `npm run build`.

## Firebase setup
Create a Firebase project and register a Web App. Enable Authentication providers, create Firestore, and enable Storage. Put the Web App configuration in `.env.local`. VITE-prefixed values are public client settings, not secrets. Never place Firebase Admin credentials, service-account JSON, payment secrets, or privileged keys in frontend code.

## Production security checklist
- Enforce authentication, role and document ownership in Firestore and Storage Security Rules.
- Grant admin roles only through trusted server-side code/custom claims.
- Validate uploads by size, content type and authorization.
- Verify mobile-money callbacks server-side before granting premium access.
- Add App Check, monitoring, backups and tested deployment.

## Planned modules
1. Authentication and user profiles
2. Grade/subject library and secure PDF resources
3. Entrance exam practice, scoring and results
4. Premium access and verified mobile-money payments
5. Admin content and user management
6. Aanaa AI learning assistant

## Status
Phase 1 foundation. Authentication remains intentionally inactive until Firebase configuration and security rules are completed and tested.