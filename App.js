import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./assets/src/components/HomeScreen";
import DetalhesProdutos from "./assets/src/components/Detalhes";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Kabum" }}
        />
        <Tab.Screen
          name="Detalhes"
          component={DetalhesProdutos}
          options={{ title: "Detalhes do Produto" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
