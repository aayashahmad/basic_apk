import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import StackNavigator from './StackNavigator';
import KitchenTableScreen from '../screens/KitchenTableScreen';
import { colors } from '../styles/globalStyles';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
    return (
        <Drawer.Navigator
            screenOptions={({ navigation }) => ({
                headerStyle: {
                    backgroundColor: colors.backgroundDark,
                    elevation: 0,
                    shadowOpacity: 0,
                },
                headerTintColor: colors.primary,
                headerTitleStyle: {
                    fontWeight: '700',
                    fontSize: 20,
                    letterSpacing: 0.3,
                },
                headerLeft: () => (
                    <TouchableOpacity
                        onPress={() => navigation.toggleDrawer()}
                        style={{ marginLeft: 16 }}
                    >
                        <Ionicons name="menu" size={28} color={colors.primary} />
                    </TouchableOpacity>
                ),
                drawerActiveTintColor: colors.primary,
                drawerInactiveTintColor: colors.textSecondary,
                drawerActiveBackgroundColor: colors.primaryLight + '15',
                drawerStyle: {
                    backgroundColor: colors.surface,
                },
                drawerLabelStyle: {
                    fontSize: 16,
                    fontWeight: '600',
                },
            })}
        >
            <Drawer.Screen
                name="Home"
                component={StackNavigator}
                options={{
                    title: 'Shopping',
                    drawerLabel: 'Home',
                    drawerIcon: ({ color }) => (
                        <Ionicons name="home-outline" size={22} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="KitchenTable"
                component={KitchenTableScreen}
                options={{
                    title: 'Kitchen Tables',
                    drawerLabel: 'Kitchen Table',
                    drawerIcon: ({ color }) => (
                        <Ionicons name="restaurant-outline" size={22} color={color} />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
};

export default DrawerNavigator;
