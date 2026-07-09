## 2025-02-20 - Fix Hardcoded RevenueCat API Keys
**Vulnerability:** Hardcoded API keys (RevenueCat for Apple and Google) in `services/revenueCat.ts`.
**Learning:** Hardcoding secrets directly in source files is a critical vulnerability as it exposes credentials to anyone with read access to the repository. While client-side API keys are generally safer than server-side secrets, they should still be managed securely via environment variables to prevent accidental exposure and allow for different environments (e.g., development, staging, production) without changing the code.
**Prevention:** Always use environment variables (e.g., `process.env.EXPO_PUBLIC_...` in Expo projects) for configuration data and secrets. Ensure `.env` files are excluded from source control using `.gitignore`.
