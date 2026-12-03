# Tiny Learners — native migration prototype

Expo SDK 54 / React Native / TypeScript. No WebView, DOM, or HTML runtime. The project reuses extracted V10 artwork and sampled instrument WAV files.

## Start on Windows

```sh
npm install
npx expo install --fix
npm run typecheck
npx expo start
```

Open the compatible Expo Go app or run `npm run android` with an Android emulator. The app is configured for landscape. To run the content logic checks: `node tests/content.cjs` after installing dependencies.

## Migration scope and gaps

All 36 activity names are registered, but this is an initial native migration, not complete V10 gameplay parity. Several activities are simplified into multiple-choice variants (shape building, sorting, garage, painting, mechanic), finger tracing has freehand overlay rather than path validation, playroom repositioning uses long press instead of drag, and some graphics use symbols. Actual animal/vehicle recordings are not embedded; those questions use spoken clues. The native app uses a new local storage key and does not automatically import browser achievements. Settings lack a parental gate. Sound sequencing, layout, gestures and performance need actual device tests. No APK has been built. Dependencies could not be installed in the execution environment. Syntax transpilation and content unit tests are not equivalent to Expo runtime testing.

## Push

The intended remote is https://github.com/alanjoseph77/Tiny_Learners.git. From the extracted project folder:

```sh
git init
git add .
git commit -m "Initial native TypeScript migration of Tiny Learners"
git branch -M main
git remote add origin https://github.com/alanjoseph77/Tiny_Learners.git
git push -u origin main
```

Use a normal non-force push. If the remote is no longer empty, inspect its history before merging.
