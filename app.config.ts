import type { ConfigContext, ExpoConfig } from "expo/config";

const config = ({ config: baseConfig }: ConfigContext): ExpoConfig => ({
  ...baseConfig,
  name: "Spotit",
  slug: "spotit",
  scheme: "spotit",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "light",
  splash: {
    resizeMode: "contain",
    backgroundColor: "#FFFC00"
  },
  assetBundlePatterns: ["**/*"],
  plugins: [
    "expo-router",
    [
      "expo-camera",
      {
        cameraPermission:
          "Spotit uses the camera to instantly identify products and find where to buy them."
      }
    ],
    [
      "expo-image-picker",
      {
        photosPermission:
          "Spotit uses your photo library to analyze saved product photos."
      }
    ]
  ],
  experiments: {
    typedRoutes: true
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: "com.spotit.app"
  },
  android: {
    package: "com.spotit.app"
  },
  extra: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
    posthogApiKey: process.env.EXPO_PUBLIC_POSTHOG_API_KEY,
    posthogHost: process.env.EXPO_PUBLIC_POSTHOG_HOST
  }
});

export default config;
