import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AnalyticsProvider } from "@/lib/analytics/AnalyticsProvider";
import { RootNavigator } from "@/navigation/RootNavigator";
import { colors } from "@/lib/theme";

const queryClient = new QueryClient();

export default function App() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AnalyticsProvider>
          <StatusBar style="dark" backgroundColor={colors.yellow} />
          <RootNavigator />
        </AnalyticsProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
