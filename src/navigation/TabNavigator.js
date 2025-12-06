import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated, TouchableOpacity, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import BillingScreen from '../screens/BillingScreen';
import OrderSuccessScreen from '../screens/OrderSuccessScreen';
import { colors, gradients, spacing, borderRadius, shadows, typography } from '../styles/globalStyles';

const Tab = createBottomTabNavigator();

// Custom Tab Bar Button with animations
const AnimatedTabButton = ({ children, onPress, accessibilityState }) => {
    const focused = accessibilityState.selected;
    const scaleValue = useRef(new Animated.Value(1)).current;
    const glowOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleValue, {
                toValue: focused ? 1.15 : 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.timing(glowOpacity, {
                toValue: focused ? 1 : 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();
    }, [focused]);

    const handlePress = () => {
        Animated.sequence([
            Animated.spring(scaleValue, {
                toValue: 0.9,
                tension: 400,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.spring(scaleValue, {
                toValue: focused ? 1.15 : 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
        ]).start();
        onPress();
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            activeOpacity={1}
            style={styles.tabButton}
        >
            <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
                {children}
            </Animated.View>
            {focused && (
                <Animated.View
                    style={[
                        styles.tabGlow,
                        { opacity: glowOpacity },
                    ]}
                />
            )}
        </TouchableOpacity>
    );
};

// Custom Tab Bar
const CustomTabBar = ({ state, descriptors, navigation }) => {
    return (
        <View style={styles.tabBarContainer}>
            <View style={styles.tabBarBlur}>
                <LinearGradient
                    colors={['rgba(30, 41, 59, 0.95)', 'rgba(30, 41, 59, 0.98)']}
                    style={styles.tabBarGradient}
                >
                    {state.routes.map((route, index) => {
                        const { options } = descriptors[route.key];
                        const isFocused = state.index === index;

                        // Skip hidden tabs (Billing, OrderSuccess)
                        if (options.tabBarButton) return null;

                        const onPress = () => {
                            const event = navigation.emit({
                                type: 'tabPress',
                                target: route.key,
                                canPreventDefault: true,
                            });

                            if (!isFocused && !event.defaultPrevented) {
                                navigation.navigate(route.name);
                            }
                        };

                        let iconName;
                        switch (route.name) {
                            case 'HomeTab':
                                iconName = isFocused ? 'home' : 'home-outline';
                                break;
                            case 'ProfileTab':
                                iconName = isFocused ? 'person' : 'person-outline';
                                break;
                            default:
                                iconName = 'ellipse-outline';
                        }

                        return (
                            <AnimatedTabButton
                                key={route.key}
                                onPress={onPress}
                                accessibilityState={{ selected: isFocused }}
                            >
                                <View style={styles.tabIconContainer}>
                                    {isFocused ? (
                                        <LinearGradient
                                            colors={gradients.primary}
                                            style={styles.activeIconBg}
                                        >
                                            <Ionicons
                                                name={iconName}
                                                size={22}
                                                color={colors.text}
                                            />
                                        </LinearGradient>
                                    ) : (
                                        <Ionicons
                                            name={iconName}
                                            size={22}
                                            color={colors.textSecondary}
                                        />
                                    )}
                                    {isFocused && (
                                        <Text style={styles.tabLabel}>
                                            {route.name === 'HomeTab' ? 'Home' : 'Profile'}
                                        </Text>
                                    )}
                                </View>
                            </AnimatedTabButton>
                        );
                    })}
                </LinearGradient>
            </View>
        </View>
    );
};

const TabNavigator = () => {
    return (
        <Tab.Navigator
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeScreen}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
            />
            {/* These screens are HIDDEN from tab bar but REQUIRED for navigation */}
            <Tab.Screen
                name="Billing"
                component={BillingScreen}
                options={{ tabBarButton: () => null }}
            />
            <Tab.Screen
                name="OrderSuccess"
                component={OrderSuccessScreen}
                options={{ tabBarButton: () => null }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBarContainer: {
        position: 'absolute',
        bottom: spacing.md,
        left: spacing.md,
        right: spacing.md,
    },
    tabBarBlur: {
        borderRadius: borderRadius.xxl,
        overflow: 'hidden',
        ...shadows.primaryGlow,
    },
    tabBarGradient: {
        flexDirection: 'row',
        paddingVertical: spacing.sm + 4,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.xxl,
        borderWidth: 1,
        borderColor: colors.glassBorder,
    },
    tabButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeIconBg: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.primaryGlow,
    },
    tabLabel: {
        ...typography.small,
        color: colors.primary,
        marginTop: 4,
        fontWeight: '600',
    },
    tabGlow: {
        position: 'absolute',
        bottom: -8,
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.primary,
        ...shadows.primaryGlow,
    },
});

export default TabNavigator;
