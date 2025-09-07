import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack";
import { Home, Settings } from "lucide-react-native";

import HomeScreen from "./screens/HomeScreen";
import SettingsScreen from "./screens/SettingsScreen";
import TomorrowForecastScreen from "./screens/TomorrowForecastScreen";
import WeeklyForecastScreen from "./screens/WeeklyForecastScreen";
import { AppProvider } from "./context/AppContext";

export type RootStackParamList = {
  Main: undefined;
  TomorrowForecastScreen: { city: string; hourlyData?: { time: string; temp: number; condition: string }[] };
  WeeklyForecastScreen: { city: string; weeklyData?: { day: string; temp: number; condition: string }[] };
};

export type BottomTabParamList = {
  Home: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const stackHeaderOptions = (title: string) => ({
  headerShown: true,
  headerTitle: title,
  headerTitleAlign: "center" as const,
  headerStyle: {
    backgroundColor: "#4A90E2",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    elevation: 4,
  },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "700" as const, fontSize: 18 },
});

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: "#4A90E2",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          backgroundColor: "#fff",
          height: 60,
          elevation: 4,
        },
        tabBarIcon: ({ color, size }) => {
          switch (route.name) {
            case "Home":
              return <Home size={size} color={color} />;
            case "Settings":
              return <Settings size={size} color={color} />;
            default:
              return null;
          }
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: true,
          headerTitle: "Home",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#4A90E2" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700" as const, fontSize: 18 },
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerShown: true,
          headerTitle: "Settings",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#4A90E2" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700" as const, fontSize: 18 },
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Main"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TomorrowForecastScreen"
            children={(props: NativeStackScreenProps<RootStackParamList, "TomorrowForecastScreen">) => (
              <TomorrowForecastScreen {...props} />
            )}
            options={() => stackHeaderOptions("Tomorrow Forecast")}
          />
          <Stack.Screen
            name="WeeklyForecastScreen"
            children={(props: NativeStackScreenProps<RootStackParamList, "WeeklyForecastScreen">) => (
              <WeeklyForecastScreen {...props} />
            )}
            options={() => stackHeaderOptions("Weekly Forecast")}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
