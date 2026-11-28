# Windows Setup Notes (Android Dev Build)

- **JDK 17**: Installed Microsoft OpenJDK 17; `JAVA_HOME` set to the Microsoft OpenJDK 17 folder.
- **Android SDK env**: `ANDROID_HOME` set; `platform-tools` added to `Path`.
- **Gradle network fix**: `~/.gradle/gradle.properties` has TLS 1.2 and IPv4 settings (fixes Maven handshake error).
- **Android Studio SDK Manager**: Installed Android SDK Platform 37, Build-Tools 37.0.0, NDK `27.1.12297006`, and CMake `3.31.6`.
- **Windows long paths**: `LongPathsEnabled=1` enabled (fixes "Filename longer than 260 characters").
- **CMake version pin**: `apps/mobile/android/gradle.properties` has `android.cmakeVersion=3.31.6` (`android/` is generated, so re-add after any `npx expo prebuild --clean`).
- **Run commands**:
  - Native Android build: `cd apps/mobile` then `npx expo run:android`
  - Later JS-only runs: `npx expo start`
