import type { NavigatorScreenParams } from "@react-navigation/native";

export type MainPagerParamList = {
  Search: undefined;
  Camera: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  MainPager: NavigatorScreenParams<MainPagerParamList> | undefined;
  Results: {
    spotId?: string;
  } | undefined;
};
