# Sharda Niketan — School Report Card App (Next.js + Firebase)

This is a starter project scaffold for a school web app:
- Next.js frontend with TailwindCSS
- Firebase for Authentication, Firestore (data), and Storage (photos)

## Quick setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a Firebase project:
   - Go to https://console.firebase.google.com/
   - Enable **Email/Password** sign-in under Authentication
   - Create a Firestore database (in native mode)
   - Enable Storage for photos

3. Add environment variables (in `.env.local`):
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   ```

4. Run locally:
   ```
   npm run dev
   ```

## Deployment
- Deploy frontend to Vercel: connect your GitHub repo and add the environment variables.
- No separate backend required — Firebase is used as the API.

## Next steps I can help with (choose any):
- Wire up Firestore queries for students/teachers/marks.
- Implement admin approval flows and email notifications.
- Add PDF generation, CSV import/export, and access control.
- Deploy to Vercel and connect Firebase, then provide the live link.


## Final steps I prepared for you
I updated the project with:
- Login page (`/login`) and teacher dashboard (`/teacher-dashboard`).
- Firestore security rules (firestore.rules) — adjust before production.
- Sample Cloud Function (functions/) that you can extend to send admin emails when teachers register.

### To deploy (summary)
1. Create a Firebase project and enable Auth (Email/Password), Firestore, and Storage.
2. Set up environment variables in Vercel with your Firebase config keys (NEXT_PUBLIC_...)
3. Push this repo to GitHub.
4. Deploy to Vercel (import from GitHub). Vercel will build and serve the Next.js app.
5. Deploy Cloud Functions:
   ```bash
   cd functions
   npm install
   firebase deploy --only functions
   ```
6. Publish Firestore rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

If you want, provide the GitHub repo URL and I will give exact commands and a step-by-step screenshot-style guide for connecting to Vercel and setting env variables. I cannot directly access your Firebase/Vercel accounts, but I prepared everything so you can deploy with 6-7 clicks.
