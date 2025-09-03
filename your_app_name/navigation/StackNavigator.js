import {StyleSheet} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';

// Template: Replace these with your actual screens
import ScreenA from '../screens/ScreenA';
import ScreenB from '../screens/ScreenB';
import ScreenC from '../screens/ScreenC';
import ScreenD from '../screens/ScreenD';
import ScreenE from '../screens/ScreenE';

const StackNavigator = () => {
  const Stack = createNativeStackNavigator();
  const Tab = createBottomTabNavigator();

  function BottomTabs() {
    return (
      <Tab.Navigator>
        <Tab.Screen
          name="ScreenA"
          component={ScreenA}
          options={{
            tabBarActiveTintColor: 'green',
            // tabBarIcon: ({focused}) => ... // Add your icon logic here
          }}
        />
        <Tab.Screen
          name="ScreenB"
          component={ScreenB}
          options={{
            tabBarActiveTintColor: 'green',
            // tabBarIcon: ({focused}) => ...
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="ScreenC"
          component={ScreenC}
          options={{
            tabBarActiveTintColor: 'green',
            // tabBarIcon: ({focused}) => ...
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="ScreenD"
          component={ScreenD}
          options={{
            tabBarActiveTintColor: 'green',
            // tabBarIcon: ({focused}) => ...
            headerShown: false,
          }}
        />
      </Tab.Navigator>
    );
  }

  function MainStack() {
    return (
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ScreenE"
          component={ScreenE}
          options={{headerShown: false}}
        />
        {/* Add more Stack.Screen entries as needed */}
      </Stack.Navigator>
    );
  }

  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  );
};

export default StackNavigator;

const styles = StyleSheet.create({});