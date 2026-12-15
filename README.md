# STAY IN CONTROL — Android 2.2

A minimalist, offline-first personal life-management app packaged as an Android WebView application.

## Visual refresh
- Refined minimalist interface with a calm evergreen palette.
- Improved typography, spacing, touch targets, cards, inputs and progress indicators.
- Persistent bottom navigation for Overview, My spaces and Settings.
- Responsive layout and light/dark/automatic theme support.

## Modules
- Daily overview and progress summary
- Customisable habit and timer trackers
- Breathing and focus timers
- Tasks and goal milestones
- Finance budgets, expenses and reminders
- Journal and mood tracking
- Calendar/history and progress reports
- JSON backup/restore, daily snapshot and CSV expense export
- Optional app-level PIN barrier

## Build APK with GitHub Actions
1. Create a GitHub repository.
2. Upload the contents of this project to the repository root.
3. Open **Actions** and run **Build Android APK**.
4. Download the `stay-in-control-android-apk` artifact from the successful run.
5. Extract the artifact and install `app-debug.apk` on your Android device.

## Local build
Requires JDK 17 and Android SDK. Run `./gradlew assembleDebug` after adding the Gradle wrapper, or build through Android Studio.

## Data and privacy
App data is stored locally in the WebView's browser storage. It is not synced to a server. The optional PIN is an app-level privacy barrier and does not encrypt the underlying local storage. Keep backups in a secure location.

## Version
2.2 — visual refresh and persistent navigation.
