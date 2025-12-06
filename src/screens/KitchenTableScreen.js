import React, { useState, useRef, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Modal, ScrollView, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, spacing, typography, borderRadius, shadows, glass, animation } from '../styles/globalStyles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Sample data
const initialTables = [
    { id: '1', name: 'Table 1', seats: 4, assignedCook: null },
    { id: '2', name: 'Table 2', seats: 2, assignedCook: null },
    { id: '3', name: 'Table 3', seats: 6, assignedCook: null },
    { id: '4', name: 'Table 4', seats: 4, assignedCook: null },
    { id: '5', name: 'Table 5', seats: 8, assignedCook: null },
    { id: '6', name: 'Table 6', seats: 2, assignedCook: null },
];

const initialCooks = [
    { id: 'c1', name: 'Chef Marco', status: 'Available' },
    { id: 'c2', name: 'Chef Lisa', status: 'Available' },
    { id: 'c3', name: 'Chef John', status: 'Available' },
    { id: 'c4', name: 'Chef Sarah', status: 'Available' },
];

// Animated Counter Component
const AnimatedCounter = ({ value, color, duration = 1000 }) => {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        animatedValue.setValue(0);
        Animated.timing(animatedValue, {
            toValue: value,
            duration,
            useNativeDriver: false,
        }).start();

        animatedValue.addListener(({ value: v }) => {
            setDisplayValue(Math.floor(v));
        });

        return () => animatedValue.removeAllListeners();
    }, [value]);

    return <Text style={[styles.statNumber, { color }]}>{displayValue}</Text>;
};

const KitchenTableScreen = () => {
    const [tables, setTables] = useState(initialTables);
    const [cooks, setCooks] = useState(initialCooks);
    const [selectedTable, setSelectedTable] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [activeTab, setActiveTab] = useState('tables');

    // Animations - start visible, then animate
    const headerSlide = useRef(new Animated.Value(-30)).current;
    const headerOpacity = useRef(new Animated.Value(0.5)).current;
    const chefBounce = useRef(new Animated.Value(0)).current;
    const chefRotate = useRef(new Animated.Value(0)).current;
    const tabIndicator = useRef(new Animated.Value(0)).current;
    const statsSlide = useRef(new Animated.Value(20)).current;
    const statsOpacity = useRef(new Animated.Value(0.5)).current;
    const buttonScale = useRef(new Animated.Value(1)).current;
    const shinePosition = useRef(new Animated.Value(-100)).current;
    const modalSlide = useRef(new Animated.Value(300)).current;

    useEffect(() => {
        // Header animation - run immediately
        Animated.parallel([
            Animated.spring(headerSlide, {
                toValue: 0,
                tension: animation.spring.tension,
                friction: animation.spring.friction,
                useNativeDriver: true,
            }),
            Animated.timing(headerOpacity, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();

        // Stats animation - run immediately
        Animated.parallel([
            Animated.spring(statsSlide, {
                toValue: 0,
                tension: animation.spring.tension,
                friction: animation.spring.friction,
                useNativeDriver: true,
            }),
            Animated.timing(statsOpacity, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();

        // Chef bounce animation (continuous)
        const bounceLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(chefBounce, {
                    toValue: -10,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(chefBounce, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ])
        );
        bounceLoop.start();

        // Chef wobble
        const wobbleLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(chefRotate, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(chefRotate, {
                    toValue: -1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.timing(chefRotate, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.delay(2000),
            ])
        );
        wobbleLoop.start();

        // Button shine
        const shineLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(shinePosition, {
                    toValue: 400,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.delay(1500),
                Animated.timing(shinePosition, {
                    toValue: -100,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        );
        shineLoop.start();

        return () => {
            bounceLoop.stop();
            wobbleLoop.stop();
            shineLoop.stop();
        };
    }, []);

    // Tab indicator animation
    useEffect(() => {
        Animated.spring(tabIndicator, {
            toValue: activeTab === 'tables' ? 0 : 1,
            tension: animation.bounce.tension,
            friction: animation.bounce.friction,
            useNativeDriver: true,
        }).start();
    }, [activeTab]);

    // Modal animation
    useEffect(() => {
        if (showAssignModal) {
            Animated.spring(modalSlide, {
                toValue: 0,
                tension: animation.spring.tension,
                friction: animation.spring.friction,
                useNativeDriver: true,
            }).start();
        } else {
            modalSlide.setValue(300);
        }
    }, [showAssignModal]);

    const chefRotation = chefRotate.interpolate({
        inputRange: [-1, 0, 1],
        outputRange: ['-5deg', '0deg', '5deg'],
    });

    const tabIndicatorTranslate = tabIndicator.interpolate({
        inputRange: [0, 1],
        outputRange: [0, (SCREEN_WIDTH - spacing.md * 2 - spacing.xs * 2) / 2],
    });

    const getTableStatus = (table) => {
        if (table.assignedCook) return 'Assigned';
        return 'No cook available';
    };

    const assignCookToTable = (cook) => {
        if (!selectedTable || cook.status !== 'Available') return;

        const updatedTables = tables.map(t =>
            t.id === selectedTable.id ? { ...t, assignedCook: cook } : t
        );
        const updatedCooks = cooks.map(c =>
            c.id === cook.id ? { ...c, status: 'Busy' } : c
        );

        setTables(updatedTables);
        setCooks(updatedCooks);
        setShowAssignModal(false);
        setSelectedTable(null);
    };

    const removeCookFromTable = (table) => {
        if (!table.assignedCook) return;

        const updatedCooks = cooks.map(c =>
            c.id === table.assignedCook.id ? { ...c, status: 'Available' } : c
        );
        const updatedTables = tables.map(t =>
            t.id === table.id ? { ...t, assignedCook: null } : t
        );

        setCooks(updatedCooks);
        setTables(updatedTables);
    };

    const openAssignModal = (table) => {
        if (table.assignedCook) removeCookFromTable(table);
        setSelectedTable(table);
        setShowAssignModal(true);
    };

    const resetAll = () => {
        setTables(initialTables);
        setCooks(initialCooks.map(c => ({ ...c, status: 'Available' })));
    };

    const handleButtonPressIn = () => {
        Animated.spring(buttonScale, {
            toValue: 0.97,
            tension: 300,
            friction: 10,
            useNativeDriver: true,
        }).start();
    };

    const handleButtonPressOut = () => {
        Animated.spring(buttonScale, {
            toValue: 1,
            tension: 300,
            friction: 10,
            useNativeDriver: true,
        }).start();
    };

    const availableCount = cooks.filter(c => c.status === 'Available').length;
    const busyCount = cooks.filter(c => c.status === 'Busy').length;
    const unassignedCount = tables.filter(t => !t.assignedCook).length;

    const renderTable = ({ item, index }) => (
        <Animated.View
            style={[
                styles.tableCard,
                {
                    opacity: statsOpacity,
                    transform: [{
                        translateX: statsSlide.interpolate({
                            inputRange: [0, 50],
                            outputRange: [0, 50 + index * 10],
                        }),
                    }],
                },
            ]}
        >
            <View style={styles.tableHeader}>
                <View style={styles.tableIconContainer}>
                    <LinearGradient colors={gradients.primary} style={styles.tableIconGradient}>
                        <Text style={styles.tableEmoji}>🍽️</Text>
                    </LinearGradient>
                </View>
                <View style={styles.tableInfo}>
                    <Text style={styles.tableName}>{item.name}</Text>
                    <Text style={styles.tableSeats}>{item.seats} seats</Text>
                </View>
            </View>

            <View style={styles.statusContainer}>
                <View style={[
                    styles.statusBadge,
                    { backgroundColor: (item.assignedCook ? colors.successGlow : colors.errorGlow) }
                ]}>
                    <Ionicons
                        name={item.assignedCook ? 'checkmark-circle' : 'alert-circle'}
                        size={18}
                        color={item.assignedCook ? colors.success : colors.error}
                    />
                    <Text style={[
                        styles.statusText,
                        { color: item.assignedCook ? colors.success : colors.error }
                    ]}>
                        {getTableStatus(item)}
                    </Text>
                </View>

                {item.assignedCook && (
                    <View style={styles.cookInfo}>
                        <Text style={styles.cookEmoji}>👨‍🍳</Text>
                        <Text style={styles.cookName}>{item.assignedCook.name}</Text>
                    </View>
                )}
            </View>

            <View style={styles.actionButtons}>
                <TouchableOpacity
                    style={styles.assignBtn}
                    onPress={() => openAssignModal(item)}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={item.assignedCook ? gradients.blue : gradients.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.assignBtnGradient}
                    >
                        <Ionicons name={item.assignedCook ? 'swap-horizontal' : 'add-circle'} size={18} color={colors.text} />
                        <Text style={styles.actionBtnText}>
                            {item.assignedCook ? 'Reassign' : 'Assign Cook'}
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>

                {item.assignedCook && (
                    <TouchableOpacity
                        style={styles.removeBtn}
                        onPress={() => removeCookFromTable(item)}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="close-circle" size={18} color={colors.error} />
                        <Text style={styles.removeBtnText}>Remove</Text>
                    </TouchableOpacity>
                )}
            </View>
        </Animated.View>
    );

    const renderCook = ({ item, index }) => (
        <Animated.View
            style={[
                styles.cookCard,
                {
                    opacity: statsOpacity,
                    transform: [{
                        translateX: statsSlide.interpolate({
                            inputRange: [0, 50],
                            outputRange: [0, 50 + index * 10],
                        }),
                    }],
                },
            ]}
        >
            <View style={styles.cookAvatar}>
                <LinearGradient
                    colors={item.status === 'Available' ? gradients.green : gradients.orange}
                    style={styles.cookAvatarGradient}
                >
                    <Text style={styles.cookAvatarEmoji}>👨‍🍳</Text>
                </LinearGradient>
            </View>
            <View style={styles.cookDetails}>
                <Text style={styles.cookCardName}>{item.name}</Text>
                <View style={[
                    styles.cookStatusBadge,
                    { backgroundColor: item.status === 'Available' ? colors.successGlow : colors.warningGlow }
                ]}>
                    <View style={[
                        styles.statusDot,
                        { backgroundColor: item.status === 'Available' ? colors.success : colors.warning }
                    ]} />
                    <Text style={[
                        styles.cookStatusText,
                        { color: item.status === 'Available' ? colors.success : colors.warning }
                    ]}>
                        {item.status}
                    </Text>
                </View>
            </View>
            {item.status === 'Busy' && (
                <View style={styles.busyBadge}>
                    <Text style={styles.busyText}>
                        {tables.find(t => t.assignedCook?.id === item.id)?.name || ''}
                    </Text>
                </View>
            )}
        </Animated.View>
    );

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            {/* Hero Section */}
            <Animated.View
                style={{
                    transform: [{ translateY: headerSlide }],
                    opacity: headerOpacity,
                }}
            >
                <LinearGradient
                    colors={gradients.primary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.heroGradient}
                >
                    <Animated.Text
                        style={[
                            styles.heroEmoji,
                            {
                                transform: [
                                    { translateY: chefBounce },
                                    { rotate: chefRotation },
                                ],
                            },
                        ]}
                    >
                        👨‍🍳
                    </Animated.Text>
                    <Text style={styles.heroTitle}>Kitchen Management</Text>
                    <Text style={styles.heroSubtitle}>Manage tables & cook assignments</Text>
                </LinearGradient>
            </Animated.View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
                <Animated.View
                    style={[
                        styles.tabIndicator,
                        { transform: [{ translateX: tabIndicatorTranslate }] },
                    ]}
                />
                <TouchableOpacity
                    style={styles.tab}
                    onPress={() => setActiveTab('tables')}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name="restaurant"
                        size={20}
                        color={activeTab === 'tables' ? colors.text : colors.textSecondary}
                    />
                    <Text style={[
                        styles.tabText,
                        activeTab === 'tables' && styles.activeTabText
                    ]}>
                        Tables ({tables.length})
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tab}
                    onPress={() => setActiveTab('cooks')}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name="people"
                        size={20}
                        color={activeTab === 'cooks' ? colors.text : colors.textSecondary}
                    />
                    <Text style={[
                        styles.tabText,
                        activeTab === 'cooks' && styles.activeTabText
                    ]}>
                        Cooks ({cooks.length})
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Stats Cards */}
            <Animated.View
                style={[
                    styles.statsContainer,
                    {
                        transform: [{ translateY: statsSlide }],
                        opacity: statsOpacity,
                    },
                ]}
            >
                <View style={[styles.statCard, { borderColor: colors.successGlow }]}>
                    <AnimatedCounter value={availableCount} color={colors.success} />
                    <Text style={styles.statLabel}>Available</Text>
                    <View style={[styles.statGlow, { backgroundColor: colors.successGlow }]} />
                </View>
                <View style={[styles.statCard, { borderColor: colors.warningGlow }]}>
                    <AnimatedCounter value={busyCount} color={colors.warning} />
                    <Text style={styles.statLabel}>Busy</Text>
                    <View style={[styles.statGlow, { backgroundColor: colors.warningGlow }]} />
                </View>
                <View style={[styles.statCard, { borderColor: colors.errorGlow }]}>
                    <AnimatedCounter value={unassignedCount} color={colors.error} />
                    <Text style={styles.statLabel}>Unassigned</Text>
                    <View style={[styles.statGlow, { backgroundColor: colors.errorGlow }]} />
                </View>
            </Animated.View>

            {/* Reset Button */}
            <TouchableOpacity
                activeOpacity={0.9}
                onPressIn={handleButtonPressIn}
                onPressOut={handleButtonPressOut}
                onPress={resetAll}
            >
                <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                    <LinearGradient
                        colors={gradients.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.resetButton}
                    >
                        <Animated.View
                            style={[
                                styles.shine,
                                { transform: [{ translateX: shinePosition }] },
                            ]}
                        />
                        <Ionicons name="refresh" size={20} color={colors.text} />
                        <Text style={styles.resetButtonText}>Reset All</Text>
                    </LinearGradient>
                </Animated.View>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                ListHeaderComponent={renderHeader}
                data={activeTab === 'tables' ? tables : cooks}
                renderItem={activeTab === 'tables' ? renderTable : renderCook}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Assign Cook Modal */}
            <Modal
                visible={showAssignModal}
                transparent
                animationType="none"
                onRequestClose={() => setShowAssignModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <TouchableOpacity
                        style={styles.modalBackdrop}
                        onPress={() => setShowAssignModal(false)}
                        activeOpacity={1}
                    />
                    <Animated.View
                        style={[
                            styles.modalContent,
                            { transform: [{ translateY: modalSlide }] },
                        ]}
                    >
                        <View style={styles.modalHandle} />
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>
                                Assign Cook to {selectedTable?.name}
                            </Text>
                            <TouchableOpacity onPress={() => setShowAssignModal(false)}>
                                <Ionicons name="close" size={28} color={colors.textSecondary} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.modalList}>
                            {cooks.map(cook => (
                                <TouchableOpacity
                                    key={cook.id}
                                    style={[
                                        styles.modalCookItem,
                                        cook.status !== 'Available' && styles.modalCookDisabled
                                    ]}
                                    onPress={() => assignCookToTable(cook)}
                                    disabled={cook.status !== 'Available'}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.modalCookAvatar}>
                                        <LinearGradient
                                            colors={cook.status === 'Available' ? gradients.green : gradients.orange}
                                            style={styles.modalCookAvatarGradient}
                                        >
                                            <Text style={styles.modalCookEmoji}>👨‍🍳</Text>
                                        </LinearGradient>
                                    </View>
                                    <View style={styles.modalCookInfo}>
                                        <Text style={styles.modalCookName}>{cook.name}</Text>
                                        <Text style={[
                                            styles.modalCookStatus,
                                            { color: cook.status === 'Available' ? colors.success : colors.warning }
                                        ]}>
                                            {cook.status}
                                        </Text>
                                    </View>
                                    {cook.status === 'Available' && (
                                        <Ionicons name="add-circle" size={28} color={colors.success} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </Animated.View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerContainer: {
        marginBottom: spacing.md,
    },
    heroGradient: {
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
        paddingBottom: spacing.xl,
        alignItems: 'center',
        borderBottomLeftRadius: borderRadius.xxxl,
        borderBottomRightRadius: borderRadius.xxxl,
    },
    heroEmoji: {
        fontSize: 64,
        marginBottom: spacing.sm,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: colors.text,
        marginBottom: spacing.xs,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        ...typography.body,
        color: 'rgba(255,255,255,0.9)',
    },
    tabContainer: {
        flexDirection: 'row',
        marginHorizontal: spacing.md,
        marginTop: spacing.md,
        backgroundColor: colors.surfaceSolid,
        borderRadius: borderRadius.lg,
        padding: spacing.xs,
        position: 'relative',
        ...shadows.small,
    },
    tabIndicator: {
        position: 'absolute',
        top: spacing.xs,
        left: spacing.xs,
        width: '50%',
        height: '100%',
        borderRadius: borderRadius.md,
        backgroundColor: colors.primary,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.sm + 2,
        borderRadius: borderRadius.md,
        gap: spacing.xs,
        zIndex: 1,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    activeTabText: {
        color: colors.text,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        marginTop: spacing.lg,
        gap: spacing.sm,
    },
    statCard: {
        flex: 1,
        ...glass.card,
        borderRadius: borderRadius.xl,
        padding: spacing.md,
        alignItems: 'center',
        borderWidth: 1,
        position: 'relative',
        overflow: 'hidden',
    },
    statGlow: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 4,
    },
    statNumber: {
        fontSize: 28,
        fontWeight: '800',
    },
    statLabel: {
        ...typography.small,
        marginTop: spacing.xs,
    },
    resetButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: spacing.md,
        marginTop: spacing.lg,
        paddingVertical: spacing.md,
        borderRadius: borderRadius.lg,
        gap: spacing.sm,
        ...shadows.primaryGlow,
        overflow: 'hidden',
    },
    shine: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: 100,
        backgroundColor: 'rgba(255,255,255,0.2)',
        transform: [{ skewX: '-20deg' }],
    },
    resetButtonText: {
        ...typography.button,
        color: colors.text,
    },
    listContent: {
        paddingHorizontal: spacing.md,
        paddingBottom: 120,
    },
    tableCard: {
        ...glass.card,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        marginTop: spacing.md,
        ...shadows.medium,
    },
    tableHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    tableIconContainer: {
        marginRight: spacing.md,
    },
    tableIconGradient: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.primaryGlow,
    },
    tableEmoji: {
        fontSize: 24,
    },
    tableInfo: {
        flex: 1,
    },
    tableName: {
        ...typography.h4,
        marginBottom: 2,
    },
    tableSeats: {
        ...typography.caption,
    },
    statusContainer: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: spacing.md,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        gap: spacing.xs,
    },
    statusText: {
        fontSize: 14,
        fontWeight: '700',
    },
    cookInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
        gap: spacing.xs,
    },
    cookEmoji: {
        fontSize: 20,
    },
    cookName: {
        ...typography.bodyMedium,
        color: colors.primary,
    },
    actionButtons: {
        flexDirection: 'row',
        marginTop: spacing.md,
        gap: spacing.sm,
    },
    assignBtn: {
        flex: 1,
        borderRadius: borderRadius.md,
        overflow: 'hidden',
        ...shadows.small,
    },
    assignBtnGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.sm + 2,
        gap: spacing.xs,
    },
    actionBtnText: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '700',
    },
    removeBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.sm + 2,
        borderRadius: borderRadius.md,
        backgroundColor: colors.error + '15',
        borderWidth: 1,
        borderColor: colors.error,
        gap: spacing.xs,
    },
    removeBtnText: {
        color: colors.error,
        fontSize: 14,
        fontWeight: '700',
    },
    // Cook Card Styles
    cookCard: {
        ...glass.card,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        marginTop: spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        ...shadows.medium,
    },
    cookAvatar: {
        marginRight: spacing.md,
    },
    cookAvatarGradient: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cookAvatarEmoji: {
        fontSize: 24,
    },
    cookDetails: {
        flex: 1,
    },
    cookCardName: {
        ...typography.h4,
        marginBottom: spacing.xs,
    },
    cookStatusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
        gap: spacing.xs,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    cookStatusText: {
        fontSize: 12,
        fontWeight: '700',
    },
    busyBadge: {
        backgroundColor: colors.warningGlow,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.md,
    },
    busyText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.warning,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.overlay,
    },
    modalContent: {
        backgroundColor: colors.surfaceSolid,
        borderTopLeftRadius: borderRadius.xxxl,
        borderTopRightRadius: borderRadius.xxxl,
        maxHeight: '70%',
    },
    modalHandle: {
        width: 40,
        height: 4,
        backgroundColor: colors.border,
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: spacing.md,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    modalTitle: {
        ...typography.h3,
    },
    modalList: {
        padding: spacing.md,
    },
    modalCookItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        backgroundColor: colors.backgroundDark,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.sm,
    },
    modalCookDisabled: {
        opacity: 0.5,
    },
    modalCookAvatar: {
        marginRight: spacing.md,
    },
    modalCookAvatarGradient: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalCookEmoji: {
        fontSize: 24,
    },
    modalCookInfo: {
        flex: 1,
    },
    modalCookName: {
        ...typography.bodyMedium,
        marginBottom: 2,
    },
    modalCookStatus: {
        fontSize: 12,
        fontWeight: '600',
    },
});

export default KitchenTableScreen;
