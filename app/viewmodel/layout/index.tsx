import Home from "@/app/view/screens/home";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { memo } from "react";
import { TouchableOpacity } from "react-native";

const Tabs: any = createBottomTabNavigator();

function TabBarButton(props: any) {
  return <TouchableOpacity {...props} activeOpacity={0.3} />;
}

const TabIcon = memo(
  ({ name, color, size }: { name: any; color: string; size: number }) => {
    return <Ionicons name={name} color={color} size={size} />;
  }
);

export default function LayoutSGA() {
    return (
        <>
        <Tabs.Navigator 
        detachInactiveScreens
        screenOptions={{
          headerShown: false,
          tabBarButton: TabBarButton,
        }}>
        <Tabs.Screen
          name="Home"
          component={Home}
          options={{
            title: "Início",
            tabBarIcon: ({ color, size }: any) => (
              <TabIcon name="menu" color={color} size={size} />
            ),
          }}
        />
        </Tabs.Navigator>
        </>
    )
}