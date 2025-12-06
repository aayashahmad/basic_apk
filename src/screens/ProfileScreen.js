import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

const ProfileScreen = () => {
    const { isLoggedIn, user, logout } = useAuth();

    if (!isLoggedIn) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={[colors.primary, colors.primaryLight]}
                    style={styles.header}
                >
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person-circle" size={100} color={colors.surface} />
                    </View>
                    <Text style={styles.headerTitle}>Welcome!</Text>
                    <Text style={styles.headerSubtitle}>Please login to view your profile</Text>
                </LinearGradient>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
            <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.header}
            >
                <View style={styles.avatarContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
                    </View>
                </View>
                <Text style={styles.headerTitle}>{user?.name || 'User'}</Text>
                <Text style={styles.headerSubtitle}>{user?.email || 'email@example.com'}</Text>
            </LinearGradient>

            <View style={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Settings</Text>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="person-outline" size={24} color={colors.primary} />
                        <Text style={styles.menuText}>Edit Profile</Text>
                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="location-outline" size={24} color={colors.primary} />
                        <Text style={styles.menuText}>Saved Addresses</Text>
                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="card-outline" size={24} color={colors.primary} />
                        <Text style={styles.menuText}>Payment Methods</Text>
                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Orders</Text>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="bag-outline" size={24} color={colors.primary} />
                        <Text style={styles.menuText}>Order History</Text>
                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Ionicons name="heart-outline" size={24} color={colors.primary} />
                        <Text style={styles.menuText}>Wishlist</Text>
                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                    <Ionicons name="log-out-outline" size={24} color={colors.error} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xl,
        alignItems: 'center',
        borderBottomLeftRadius: borderRadius.xl,
        borderBottomRightRadius: borderRadius.xl,
    },
    avatarContainer: {
        marginBottom: spacing.md,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        ...shadows.large,
    },
    avatarText: {
        fontSize: 40,
        fontWeight: '700',
        color: colors.primary,
    },
    headerTitle: {
        ...typography.h2,
        color: colors.surface,
        marginBottom: spacing.xs,
    },
    headerSubtitle: {
        ...typography.body,
        color: colors.surface,
        opacity: 0.9,
    },
    content: {
        padding: spacing.lg,
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.md,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: borderRadius.md,
        marginBottom: spacing.sm,
        ...shadows.small,
    },
    menuText: {
        ...typography.bodyMedium,
        flex: 1,
        marginLeft: spacing.md,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.errorLight,
        padding: spacing.md,
        borderRadius: borderRadius.md,
        marginTop: spacing.lg,
    },
    logoutText: {
        ...typography.bodyMedium,
        color: colors.error,
        marginLeft: spacing.sm,
    },
});

export default ProfileScreen;
