import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LayoutSGA from "../layout";

const Stack: any = createNativeStackNavigator();

export default function NavigationViewModel() {
    return (
        <Stack.Navigator       
        screenOptions={{
        headerShown: false,
        statusBarStyle: "dark",
        animation: "fade",
      }}>
           <Stack.Screen name="Layout" component={LayoutSGA} /> 
        </Stack.Navigator>
    )
}