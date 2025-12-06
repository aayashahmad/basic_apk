import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from './TabNavigator';

const Stack = createStackNavigator();

const StackNavigator = ({ route }) => {
    const initialTab = route?.params?.initialTab;
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="Tabs"
                component={TabNavigator}
                initialParams={{ initialTab }}
            />
        </Stack.Navigator>
    );
};

export default StackNavigator;
