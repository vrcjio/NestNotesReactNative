import React from "react";
import { StatusBar } from "expo-status-bar";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "./Screens/HomeScreen";
import ProfileScreen from "./Screens/ProfileScreen";
import GlobalContext from "./API's/GlabalContext";

import AddNoteScreen from "./Screens/AddNoteScreen";
import Header from "./components/Header";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <GlobalContext>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen
            name="Home"
            options={{
              headerTitle: () => <Header name="Home" icon="home" />,
            }}
            component={HomeScreen}
          />

          <Stack.Screen
            name="Add Note"
            options={{
              headerTitle: () => <Header name="Note" icon="addfile" />,
            }}
            component={AddNoteScreen}
          />

          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </GlobalContext>
  );
}
