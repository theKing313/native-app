import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "../screens/HomeScreen";
// import DetailScreen from "../screens/DetailScreen";

// export type RootStackParamList = {
//   Home: undefined;
//   Detail: { article: any };
// };

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Новости" }}
        />
        {/* <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: "Детали" }}
        /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
