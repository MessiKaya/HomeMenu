import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../scr/homeScreen";
import ProfileScreen from "../scr/profileScreen";
import SettingsScreen from "../scr/settingsScreen";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerTintColor: "#FEF3E2",
        headerTransparent: true,
        tabBarActiveTintColor: "#FEF3E2",
        headerStyle: { backgroundColor: "transparent" },
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: "rgba(0,0,0,0.8)",
          position: "absolute",
          elevation: 0,
        },
        tabBarBackground: () => <BlurView intensity={50} style={{ flex: 1 }} />,
      }}
    >
      <Tab.Screen
        name="Duraklar"
        component={HomeScreen}
        options={{
          headerTitleAlign: "center",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              color={"#FEF3E2"}
              size={30}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerTitleAlign: "center",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "information-sharp" : "information-outline"}
              color={"#FEF3E2"}
              size={30}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerTitleAlign: "center",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "settings-sharp" : "settings-outline"}
              color={"#FEF3E2"}
              size={30}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
