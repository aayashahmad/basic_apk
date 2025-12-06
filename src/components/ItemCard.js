import React, { useRef, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, gradients, spacing, typography, borderRadius, shadows, glass } from '../styles/globalStyles';

const ItemCard = ({ item, isWishlisted = false, onWishlistToggle }) => {
    const navigation = useNavigation();
    const [pressing, setPressing] = useState(false);

    // Animations
    const cardScale = useRef(new Animated.Value(1)).current;
    const cardRotate = useRef(new Animated.Value(0)).current;
    const heartScale = useRef(new Animated.Value(1)).current;
    const imageScale = useRef(new Animated.Value(1)).current;
    const shinePosition = useRef(new Animated.Value(-80)).current;
    const badgePulse = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Badge pulse animation
        const pulseLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(badgePulse, {
                    toValue: 1.1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(badgePulse, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        );
        pulseLoop.start();

        // Button shine animation
        const shineLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(shinePosition, {
                    toValue: 200,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.delay(2000),
                Animated.timing(shinePosition, {
                    toValue: -80,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        );
        shineLoop.start();

        return () => {
            pulseLoop.stop();
            shineLoop.stop();
        };
    }, []);

    const handlePressIn = () => {
        setPressing(true);
        Animated.parallel([
            Animated.spring(cardScale, {
                toValue: 1.03,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.spring(cardRotate, {
                toValue: 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.spring(imageScale, {
                toValue: 1.1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const handlePressOut = () => {
        setPressing(false);
        Animated.parallel([
            Animated.spring(cardScale, {
                toValue: 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.spring(cardRotate, {
                toValue: 0,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.spring(imageScale, {
                toValue: 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const handleWishlistPress = () => {
        Animated.sequence([
            Animated.spring(heartScale, {
                toValue: 1.4,
                tension: 400,
                friction: 5,
                useNativeDriver: true,
            }),
            Animated.spring(heartScale, {
                toValue: 1,
                tension: 400,
                friction: 5,
                useNativeDriver: true,
            }),
        ]).start();
        onWishlistToggle?.();
    };

    const handleBuyNow = () => {
        navigation.navigate('Billing', { item, quantity: 1 });
    };

    const rotation = cardRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '1.5deg'],
    });

    const renderStars = () => {
        const rating = item.rating || 4.5;
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Ionicons
                    key={i}
                    name={i <= rating ? 'star' : i - 0.5 <= rating ? 'star-half' : 'star-outline'}
                    size={12}
                    color="#FFD700"
                />
            );
        }
        return stars;
    };

    const originalPrice = item.price * 1.2;
    const discount = 20;

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handleBuyNow}
        >
            <Animated.View
                style={[
                    styles.card,
                    {
                        transform: [
                            { scale: cardScale },
                            { rotate: rotation },
                        ],
                    },
                    pressing && styles.cardPressed,
                ]}
            >
                {/* NEW Badge */}
                <Animated.View
                    style={[
                        styles.badgeContainer,
                        { transform: [{ scale: badgePulse }] },
                    ]}
                >
                    <LinearGradient
                        colors={gradients.blue}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.badge}
                    >
                        <Text style={styles.badgeText}>NEW</Text>
                    </LinearGradient>
                </Animated.View>

                {/* Wishlist Heart */}
                <TouchableOpacity
                    style={styles.wishlistButton}
                    onPress={handleWishlistPress}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                        {isWishlisted ? (
                            <LinearGradient
                                colors={gradients.primary}
                                style={styles.heartGradient}
                            >
                                <Ionicons name="heart" size={16} color={colors.text} />
                            </LinearGradient>
                        ) : (
                            <View style={styles.heartOutline}>
                                <Ionicons name="heart-outline" size={18} color={colors.textSecondary} />
                            </View>
                        )}
                    </Animated.View>
                </TouchableOpacity>

                {/* Product Image/Emoji */}
                <Animated.View
                    style={[
                        styles.imageContainer,
                        { transform: [{ scale: imageScale }] },
                    ]}
                >
                    <LinearGradient
                        colors={[colors.primary + '30', colors.accent + '30']}
                        style={styles.imageGradient}
                    >
                        <Text style={styles.productEmoji}>{item.emoji}</Text>
                    </LinearGradient>
                </Animated.View>

                {/* Product Info */}
                <View style={styles.infoContainer}>
                    <Text style={styles.productName} numberOfLines={2}>
                        {item.title}
                    </Text>

                    {/* Rating */}
                    <View style={styles.ratingContainer}>
                        <View style={styles.stars}>
                            {renderStars()}
                        </View>
                        <Text style={styles.ratingCount}>(128)</Text>
                    </View>

                    {/* Price */}
                    <View style={styles.priceContainer}>
                        <Text style={styles.price}>₹{item.price.toLocaleString('en-IN')}</Text>
                        <Text style={styles.originalPrice}>
                            ₹{originalPrice.toLocaleString('en-IN')}
                        </Text>
                    </View>

                    {/* Discount Badge */}
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{discount}% OFF</Text>
                    </View>
                </View>

                {/* Buy Now Button */}
                <TouchableOpacity
                    style={styles.buyButton}
                    onPress={handleBuyNow}
                    activeOpacity={0.9}
                >
                    <LinearGradient
                        colors={gradients.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.buyButtonGradient}
                    >
                        <Animated.View
                            style={[
                                styles.buttonShine,
                                { transform: [{ translateX: shinePosition }] },
                            ]}
                        />
                        <Ionicons name="bag-add" size={16} color={colors.text} />
                        <Text style={styles.buyButtonText}>Buy Now</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        ...glass.card,
        borderRadius: borderRadius.xl,
        padding: spacing.sm,
        margin: spacing.xs,
        ...shadows.medium,
        position: 'relative',
    },
    cardPressed: {
        ...shadows.large,
    },
    badgeContainer: {
        position: 'absolute',
        top: spacing.sm,
        left: spacing.sm,
        zIndex: 10,
    },
    badge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 3,
        borderRadius: borderRadius.sm,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: colors.text,
        letterSpacing: 0.5,
    },
    wishlistButton: {
        position: 'absolute',
        top: spacing.sm,
        right: spacing.sm,
        zIndex: 10,
    },
    heartGradient: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    heartOutline: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: colors.glass,
        alignItems: 'center',
        justifyContent: 'center',
    },
    imageContainer: {
        alignItems: 'center',
        marginTop: spacing.lg,
        marginBottom: spacing.sm,
    },
    imageGradient: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.primary + '50',
    },
    productEmoji: {
        fontSize: 40,
    },
    infoContainer: {
        paddingHorizontal: spacing.xs,
    },
    productName: {
        ...typography.captionBold,
        color: colors.text,
        marginBottom: spacing.xs,
        lineHeight: 18,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    stars: {
        flexDirection: 'row',
        gap: 1,
    },
    ratingCount: {
        ...typography.small,
        marginLeft: spacing.xs,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing.xs,
    },
    price: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.primary,
    },
    originalPrice: {
        ...typography.small,
        textDecorationLine: 'line-through',
        color: colors.textTertiary,
    },
    discountBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.success + '20',
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
        borderRadius: borderRadius.sm,
        marginBottom: spacing.sm,
    },
    discountText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.success,
    },
    buyButton: {
        borderRadius: borderRadius.md,
        overflow: 'hidden',
    },
    buyButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.sm,
        gap: spacing.xs,
        position: 'relative',
        overflow: 'hidden',
    },
    buttonShine: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: 60,
        backgroundColor: 'rgba(255,255,255,0.25)',
        transform: [{ skewX: '-20deg' }],
    },
    buyButtonText: {
        ...typography.captionBold,
        color: colors.text,
    },
});

export default ItemCard;
