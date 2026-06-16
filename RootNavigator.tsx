import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ResultsScreen } from "@/features/results/ResultsScreen";
import { colors } from "@/lib/theme";
import type { RootStackParamList } from "@/types/navigation";
import { MainPager } from "./MainPager";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainPager"
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.white
          }
        }}
      >
        <Stack.Screen name="MainPager" component={MainPager} />
        <Stack.Screen
          name="Results"
          component={ResultsScreen}
          options={{
            presentation: "card",
            animation: "slide_from_right"
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
