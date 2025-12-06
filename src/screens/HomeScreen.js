import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Animated,
    RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ItemCard from '../components/ItemCard';
import { products, categories } from '../data/products';
import { colors, gradients, spacing, typography, borderRadius, shadows, glass, animation } from '../styles/globalStyles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Get greeting based on time
const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return { text: 'Good Morning', emoji: '🌅' };
    if (hour >= 12 && hour < 17) return { text: 'Good Afternoon', emoji: '☀️' };
    if (hour >= 17 && hour < 21) return { text: 'Good Evening', emoji: '👋' };
    return { text: 'Good Night', emoji: '🌙' };
};

// Animated Floating Shape
const FloatingShape = ({ size, color, startX, startY, duration }) => {
    const floatAnim = useRef(new Animated.Value(0)).current;
    const opacityAnim = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        const float = Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, {
                    toValue: -30,
                    duration: duration,
                    useNativeDriver: true,
                }),
                Animated.timing(floatAnim, {
                    toValue: 0,
                    duration: duration,
                    useNativeDriver: true,
                }),
            ])
        );
        float.start();
        return () => float.stop();
    }, []);

    return (
        <Animated.View
            style={[
                styles.floatingShape,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    backgroundColor: color,
                    left: startX,
                    top: startY,
                    opacity: opacityAnim,
                    transform: [{ translateY: floatAnim }],
                },
            ]}
        />
    );
};

const HomeScreen = () => {
    const navigation = useNavigation();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchFocused, setSearchFocused] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [wishlist, setWishlist] = useState([]);
    const greeting = getGreeting();

    // Animations
    const heroSlide = useRef(new Animated.Value(-50)).current;
    const heroOpacity = useRef(new Animated.Value(0)).current;
    const searchScale = useRef(new Animated.Value(1)).current;
    const searchGlow = useRef(new Animated.Value(0)).current;
    const searchIconPulse = useRef(new Animated.Value(1)).current;
    const shinePosition = useRef(new Animated.Value(-200)).current;
    const categoryScale = useRef(new Animated.Value(1)).current;
    const greetingSlide = useRef(new Animated.Value(30)).current;
    const greetingOpacity = useRef(new Animated.Value(0)).current;
    const subtitleSlide = useRef(new Animated.Value(30)).current;
    const subtitleOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Hero animations
        Animated.parallel([
            Animated.spring(heroSlide, {
                toValue: 0,
                tension: animation.spring.tension,
                friction: animation.spring.friction,
                useNativeDriver: true,
            }),
            Animated.timing(heroOpacity, {
                toValue: 1,
                duration: animation.standard,
                useNativeDriver: true,
            }),
        ]).start();

        // Staggered text reveal
        setTimeout(() => {
            Animated.parallel([
                Animated.spring(greetingSlide, {
                    toValue: 0,
                    tension: animation.spring.tension,
                    friction: animation.spring.friction,
                    useNativeDriver: true,
                }),
                Animated.timing(greetingOpacity, {
                    toValue: 1,
                    duration: animation.standard,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 200);

        setTimeout(() => {
            Animated.parallel([
                Animated.spring(subtitleSlide, {
                    toValue: 0,
                    tension: animation.spring.tension,
                    friction: animation.spring.friction,
                    useNativeDriver: true,
                }),
                Animated.timing(subtitleOpacity, {
                    toValue: 1,
                    duration: animation.standard,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 400);

        // Continuous shine effect
        const shineLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(shinePosition, {
                    toValue: SCREEN_WIDTH + 100,
                    duration: 2500,
                    useNativeDriver: true,
                }),
                Animated.delay(2000),
                Animated.timing(shinePosition, {
                    toValue: -200,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        );
        shineLoop.start();

        // Search icon pulse
        const pulseLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(searchIconPulse, {
                    toValue: 1.15,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(searchIconPulse, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        );
        pulseLoop.start();

        return () => {
            shineLoop.stop();
            pulseLoop.stop();
        };
    }, []);

    // Search focus animations
    useEffect(() => {
        Animated.parallel([
            Animated.spring(searchScale, {
                toValue: searchFocused ? 1.02 : 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.timing(searchGlow, {
                toValue: searchFocused ? 1 : 0,
                duration: 200,
                useNativeDriver: false,
            }),
        ]).start();
    }, [searchFocused]);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    };

    const toggleWishlist = (productId) => {
        setWishlist(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        );
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'All': return '⭐';
            case 'Electronics': return '📱';
            case 'Clothing': return '👕';
            case 'Home': return '🏠';
            case 'Sports': return '⚽';
            case 'Books': return '📚';
            default: return '📦';
        }
    };

    const getCategoryCount = (category) => {
        if (category === 'All') return products.length;
        return products.filter(p => p.category === category).length;
    };

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            {/* Hero Section */}
            <Animated.View
                style={{
                    transform: [{ translateY: heroSlide }],
                    opacity: heroOpacity,
                }}
            >
                <LinearGradient
                    colors={[colors.primary, colors.accent, colors.gradientBlueEnd]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.heroGradient}
                >
                    {/* Floating Shapes */}
                    <FloatingShape size={80} color="rgba(255,255,255,0.1)" startX={20} startY={30} duration={3000} />
                    <FloatingShape size={50} color="rgba(255,255,255,0.08)" startX={SCREEN_WIDTH - 100} startY={60} duration={2500} />
                    <FloatingShape size={30} color="rgba(255,255,255,0.12)" startX={SCREEN_WIDTH / 2} startY={100} duration={2800} />
                    <FloatingShape size={60} color="rgba(255,255,255,0.06)" startX={60} startY={120} duration={3200} />

                    {/* Content */}
                    <View style={styles.heroContent}>
                        <Animated.View
                            style={{
                                transform: [{ translateY: greetingSlide }],
                                opacity: greetingOpacity,
                            }}
                        >
                            <Text style={styles.greeting}>
                                {greeting.text} {greeting.emoji}
                            </Text>
                        </Animated.View>

                        <Animated.View
                            style={{
                                transform: [{ translateY: subtitleSlide }],
                                opacity: subtitleOpacity,
                                overflow: 'hidden',
                            }}
                        >
                            <View style={styles.subtitleContainer}>
                                <Text style={styles.heroSubtitle}>Discover Amazing Products</Text>
                                <Animated.View
                                    style={[
                                        styles.heroShine,
                                        { transform: [{ translateX: shinePosition }] },
                                    ]}
                                />
                            </View>
                        </Animated.View>
                    </View>

                    {/* Wave Bottom */}
                    <View style={styles.waveContainer}>
                        <View style={styles.wave} />
                    </View>
                </LinearGradient>
            </Animated.View>

            {/* Search Bar */}
            <Animated.View
                style={[
                    styles.searchWrapper,
                    {
                        transform: [{ scale: searchScale }],
                        shadowOpacity: searchGlow.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.15, 0.4],
                        }),
                        shadowColor: searchFocused ? colors.primary : '#000',
                    },
                ]}
            >
                <View
                    style={[
                        styles.searchContainer,
                        searchFocused && styles.searchContainerFocused,
                    ]}
                >
                    <Animated.View style={{ transform: [{ scale: searchIconPulse }] }}>
                        <Ionicons
                            name="search"
                            size={22}
                            color={searchFocused ? colors.primary : colors.textSecondary}
                        />
                    </Animated.View>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search products..."
                        placeholderTextColor={colors.textTertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity style={styles.micButton}>
                        <Ionicons name="mic-outline" size={22} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>
            </Animated.View>

            {/* Category Pills */}
            <View style={styles.categorySection}>
                <Text style={styles.sectionTitle}>Categories</Text>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={categories}
                    keyExtractor={item => item}
                    contentContainerStyle={styles.categoryList}
                    snapToInterval={100}
                    decelerationRate="fast"
                    renderItem={({ item }) => {
                        const isActive = selectedCategory === item;
                        return (
                            <TouchableOpacity
                                onPress={() => setSelectedCategory(item)}
                                activeOpacity={0.8}
                            >
                                {isActive ? (
                                    <LinearGradient
                                        colors={gradients.primary}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={[styles.categoryPill, styles.categoryPillActive]}
                                    >
                                        <Text style={styles.categoryIcon}>{getCategoryIcon(item)}</Text>
                                        <Text style={styles.categoryTextActive}>{item}</Text>
                                        <View style={styles.categoryBadge}>
                                            <Text style={styles.categoryBadgeText}>{getCategoryCount(item)}</Text>
                                        </View>
                                    </LinearGradient>
                                ) : (
                                    <View style={styles.categoryPill}>
                                        <Text style={styles.categoryIcon}>{getCategoryIcon(item)}</Text>
                                        <Text style={styles.categoryText}>{item}</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    }}
                />
            </View>

            {/* Products Header */}
            <View style={styles.productsHeader}>
                <Text style={styles.sectionTitle}>
                    {selectedCategory === 'All' ? 'All Products' : selectedCategory}
                </Text>
                <Text style={styles.productCount}>{filteredProducts.length} items</Text>
            </View>
        </View>
    );

    const renderProduct = ({ item, index }) => (
        <Animated.View
            style={[
                styles.productWrapper,
                {
                    opacity: heroOpacity,
                    transform: [{
                        translateY: heroSlide.interpolate({
                            inputRange: [-50, 0],
                            outputRange: [20 + index * 5, 0],
                        }),
                    }],
                },
            ]}
        >
            <ItemCard
                item={item}
                isWishlisted={wishlist.includes(item.id)}
                onWishlistToggle={() => toggleWishlist(item.id)}
            />
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                ListHeaderComponent={renderHeader}
                data={filteredProducts}
                renderItem={renderProduct}
                keyExtractor={item => item.id}
                numColumns={2}
                columnWrapperStyle={styles.productRow}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={colors.primary}
                        colors={[colors.primary, colors.accent]}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyEmoji}>🔍</Text>
                        <Text style={styles.emptyText}>No products found</Text>
                        <Text style={styles.emptySubtext}>Try a different search or category</Text>
                    </View>
                }
            />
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
        paddingTop: spacing.xl,
        paddingBottom: spacing.xxxl,
        paddingHorizontal: spacing.lg,
        borderBottomLeftRadius: borderRadius.xxxl,
        borderBottomRightRadius: borderRadius.xxxl,
        position: 'relative',
        overflow: 'hidden',
    },
    floatingShape: {
        position: 'absolute',
    },
    heroContent: {
        alignItems: 'center',
        paddingVertical: spacing.lg,
        zIndex: 1,
    },
    greeting: {
        fontSize: 28,
        fontWeight: '800',
        color: colors.text,
        marginBottom: spacing.sm,
        letterSpacing: -0.5,
    },
    subtitleContainer: {
        position: 'relative',
        overflow: 'hidden',
    },
    heroSubtitle: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },
    heroShine: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: 100,
        backgroundColor: 'rgba(255,255,255,0.3)',
        transform: [{ skewX: '-20deg' }],
    },
    waveContainer: {
        position: 'absolute',
        bottom: -1,
        left: 0,
        right: 0,
        height: 30,
        overflow: 'hidden',
    },
    wave: {
        position: 'absolute',
        bottom: 0,
        left: -10,
        right: -10,
        height: 60,
        backgroundColor: colors.background,
        borderTopLeftRadius: 100,
        borderTopRightRadius: 100,
    },
    searchWrapper: {
        marginHorizontal: spacing.md,
        marginTop: -spacing.xl,
        borderRadius: borderRadius.xl,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 16,
        elevation: 12,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        ...glass.card,
        borderRadius: borderRadius.xl,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm + 4,
        gap: spacing.sm,
    },
    searchContainerFocused: {
        borderColor: colors.primary,
        borderWidth: 2,
    },
    searchInput: {
        flex: 1,
        ...typography.body,
        color: colors.text,
    },
    micButton: {
        padding: spacing.xs,
        marginLeft: spacing.xs,
    },
    categorySection: {
        marginTop: spacing.xl,
    },
    sectionTitle: {
        ...typography.h3,
        marginHorizontal: spacing.md,
        marginBottom: spacing.md,
    },
    categoryList: {
        paddingHorizontal: spacing.md,
        gap: spacing.sm,
    },
    categoryPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
        backgroundColor: colors.glass,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        marginRight: spacing.sm,
        gap: spacing.xs,
    },
    categoryPillActive: {
        borderWidth: 0,
        ...shadows.primaryGlow,
    },
    categoryIcon: {
        fontSize: 16,
    },
    categoryText: {
        ...typography.captionBold,
        color: colors.textSecondary,
    },
    categoryTextActive: {
        ...typography.captionBold,
        color: colors.text,
    },
    categoryBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
        marginLeft: 2,
    },
    categoryBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.text,
    },
    productsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: spacing.xl,
        marginHorizontal: spacing.md,
    },
    productCount: {
        ...typography.caption,
        color: colors.primary,
    },
    productWrapper: {
        flex: 1,
        maxWidth: '50%',
    },
    productRow: {
        paddingHorizontal: spacing.sm,
        gap: spacing.sm,
    },
    listContent: {
        paddingBottom: 120,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: spacing.xxl,
    },
    emptyEmoji: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    emptyText: {
        ...typography.h3,
        marginBottom: spacing.xs,
    },
    emptySubtext: {
        ...typography.body,
    },
});

export default HomeScreen;
