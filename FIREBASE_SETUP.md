# Enable shared auctions

Shared auctions use Firebase Authentication and Realtime Database. Without this setup the app remains local-only, and invitees cannot see each other's team selections or bids.

1. Create a Firebase project and register a Web app.
2. In **Authentication → Sign-in method**, enable **Anonymous**. Add the deployed website's domain under **Authorized domains**.
3. Create a **Realtime Database**.
4. In Realtime Database **Rules**, publish the contents of `database.rules.json`.
5. Copy `.env.example` to `.env.local` and fill in the Web app config values from Firebase. Use the Realtime Database URL shown in the Firebase console for `VITE_FIREBASE_DATABASE_URL`.
6. Restart `npm run dev`. For production, set the same `VITE_FIREBASE_*` values in the hosting provider's environment settings and redeploy.

The Firebase Web config is intended for client apps. The database rules restrict auction state writes to the room host, team claims to the signed-in anonymous user, and bid/chat commands to the participant who owns that team. The host must keep the auction tab open while the auction runs; it is the authoritative timer and processes participant actions.
