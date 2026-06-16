import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import { CameraScreen } from "@/features/camera/CameraScreen";
import { ProfileScreen } from "@/features/profile/ProfileScreen";
import { SearchScreen } from "@/features/search/SearchScreen";
import type { MainPagerParamList } from "@/types/navigation";

const Pager = createMaterialTopTabNavigator<MainPagerParamList>();

export function MainPager() {
  return (
    <Pager.Navigator
      initialRouteName="Camera"
      screenOptions={{
        lazy: true,
        swipeEnabled: true,
        tabBarStyle: { display: "none" }
      }}
    >
      <Pager.Screen name="Search" component={SearchScreen} />
      <Pager.Screen name="Camera" component={CameraScreen} />
      <Pager.Screen name="Profile" component={ProfileScreen} />
    </Pager.Navigator>
  );
}
