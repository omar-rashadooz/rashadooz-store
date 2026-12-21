GitHub Actions workflow for building the Android APK.

Install:
1. Copy the .github directory from this package into the ROOT of your
   rashadooz-store repository (the same level as Apk/, index.html and app.js).
2. Commit and push to the main branch.
3. Open the repository on GitHub, then Actions.
4. Open "Build Android APK".
5. Download the "rashadooz-store-debug-apk" artifact after the workflow succeeds.

The workflow runs automatically when files inside Apk/ change, and can also
be started manually using Actions > Build Android APK > Run workflow.

Output:
app-debug.apk

This is a debug APK for testing and direct installation. It is not a
Play Store release-signed APK.
