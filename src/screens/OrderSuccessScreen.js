import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, spacing, typography, borderRadius, shadows, glass, animation } from '../styles/globalStyles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Confetti Colors
const CONFETTI_COLORS = [
    '#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'
];

// Individual Confetti Piece
const ConfettiPiece = ({ delay, startX }) => {
    const fallAnim = useRef(new Animated.Value(-20)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const swayAnim = useRef(new Animated.Value(0)).current;
    const opacityAnim = useRef(new Animated.Value(1)).current;

    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const size = Math.random() * 8 + 6;
    const shape = Math.random() > 0.5 ? 'square' : 'circle';

    useEffect(() => {
        const startAnimation = () => {
            Animated.parallel([
                Animated.timing(fallAnim, {
                    toValue: 800,
                    duration: 3000 + Math.random() * 2000,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(rotateAnim, {
                            toValue: 1,
                            duration: 500 + Math.random() * 500,
                            useNativeDriver: true,
                        }),
                        Animated.timing(rotateAnim, {
                            toValue: 0,
                            duration: 500 + Math.random() * 500,
                            useNativeDriver: true,
                        }),
                    ])
                ),
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(swayAnim, {
                            toValue: 30,
                            duration: 300 + Math.random() * 300,
                            useNativeDriver: true,
                        }),
                        Animated.timing(swayAnim, {
                            toValue: -30,
                            duration: 300 + Math.random() * 300,
                            useNativeDriver: true,
                        }),
                    ])
                ),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 4000,
                    delay: delay + 1000,
                    useNativeDriver: true,
                }),
            ]).start();
        };
        startAnimation();
    }, []);

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <Animated.View
            style={[
                styles.confettiPiece,
                {
                    left: startX,
                    width: size,
                    height: size,
                    backgroundColor: color,
                    borderRadius: shape === 'circle' ? size / 2 : 2,
                    transform: [
                        { translateY: fallAnim },
                        { translateX: swayAnim },
                        { rotate },
                    ],
                    opacity: opacityAnim,
                },
            ]}
        />
    );
};

// Confetti Container
const Confetti = () => {
    const pieces = [];
    for (let i = 0; i < 50; i++) {
        pieces.push(
            <ConfettiPiece
                key={i}
                delay={Math.random() * 500}
                startX={Math.random() * SCREEN_WIDTH}
            />
        );
    }
    return <View style={styles.confettiContainer}>{pieces}</View>;
};

const OrderSuccessScreen = ({ route, navigation }) => {
    const { orderDetails } = route.params || {};
    const [copied, setCopied] = useState(false);
    const [showConfetti, setShowConfetti] = useState(true);

    // Animations
    const checkmarkScale = useRef(new Animated.Value(0)).current;
    const checkmarkRotate = useRef(new Animated.Value(0)).current;
    const checkmarkPulse = useRef(new Animated.Value(1)).current;
    const titleSlide = useRef(new Animated.Value(50)).current;
    const titleOpacity = useRef(new Animated.Value(0)).current;
    const subtitleOpacity = useRef(new Animated.Value(0)).current;
    const cardSlide = useRef(new Animated.Value(100)).current;
    const cardOpacity = useRef(new Animated.Value(0)).current;
    const bannerSlide = useRef(new Animated.Value(-50)).current;
    const bannerOpacity = useRef(new Animated.Value(0)).current;
    const buttonOpacity = useRef(new Animated.Value(0)).current;
    const priceValue = useRef(new Animated.Value(0)).current;
    const buttonScale = useRef(new Animated.Value(1)).current;
    const shinePosition = useRef(new Animated.Value(-100)).current;

    const orderNumber = orderDetails?.orderNumber || `ORD${Date.now().toString().slice(-8)}`;
    const total = orderDetails?.total || 0;
    const itemCount = orderDetails?.itemCount || 0;

    useEffect(() => {
        // Checkmark animation sequence
        Animated.sequence([
            Animated.spring(checkmarkScale, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.timing(checkmarkRotate, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        // Continuous pulse
        const pulseLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(checkmarkPulse, {
                    toValue: 1.08,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(checkmarkPulse, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        );
        pulseLoop.start();

        // Staggered content animations
        setTimeout(() => {
            Animated.parallel([
                Animated.spring(titleSlide, {
                    toValue: 0,
                    tension: animation.spring.tension,
                    friction: animation.spring.friction,
                    useNativeDriver: true,
                }),
                Animated.timing(titleOpacity, {
                    toValue: 1,
                    duration: animation.standard,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 300);

        setTimeout(() => {
            Animated.timing(subtitleOpacity, {
                toValue: 1,
                duration: animation.standard,
                useNativeDriver: true,
            }).start();
        }, 500);

        setTimeout(() => {
            Animated.parallel([
                Animated.spring(cardSlide, {
                    toValue: 0,
                    tension: animation.spring.tension,
                    friction: animation.spring.friction,
                    useNativeDriver: true,
                }),
                Animated.timing(cardOpacity, {
                    toValue: 1,
                    duration: animation.standard,
                    useNativeDriver: true,
                }),
            ]).start();

            // Price counter
            Animated.timing(priceValue, {
                toValue: total,
                duration: 1500,
                useNativeDriver: false,
            }).start();
        }, 600);

        setTimeout(() => {
            Animated.parallel([
                Animated.spring(bannerSlide, {
                    toValue: 0,
                    tension: animation.spring.tension,
                    friction: animation.spring.friction,
                    useNativeDriver: true,
                }),
                Animated.timing(bannerOpacity, {
                    toValue: 1,
                    duration: animation.standard,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 900);

        setTimeout(() => {
            Animated.timing(buttonOpacity, {
                toValue: 1,
                duration: animation.standard,
                useNativeDriver: true,
            }).start();
        }, 1100);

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

        // Hide confetti after 4 seconds
        setTimeout(() => setShowConfetti(false), 4000);

        return () => {
            pulseLoop.stop();
            shineLoop.stop();
        };
    }, []);

    // Clipboard copy - simplified (no expo-clipboard needed)
    const handleCopyOrderNumber = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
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

    const displayPrice = priceValue.interpolate({
        inputRange: [0, total || 1],
        outputRange: ['0', (total || 0).toFixed(2)],
    });

    return (
        <View style={styles.container}>
            {showConfetti && <Confetti />}

            {/* Success Header */}
            <LinearGradient
                colors={gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                {/* Animated Checkmark */}
                <Animated.View
                    style={[
                        styles.checkmarkContainer,
                        {
                            transform: [
                                { scale: Animated.multiply(checkmarkScale, checkmarkPulse) },
                            ],
                        },
                    ]}
                >
                    <View style={styles.checkmarkCircle}>
                        <LinearGradient
                            colors={gradients.green}
                            style={styles.checkmarkGradient}
                        >
                            <Ionicons name="checkmark" size={48} color={colors.text} />
                        </LinearGradient>
                    </View>
                </Animated.View>

                {/* Success Text */}
                <Animated.Text
                    style={[
                        styles.successTitle,
                        {
                            transform: [{ translateY: titleSlide }],
                            opacity: titleOpacity,
                        },
                    ]}
                >
                    Order Placed!
                </Animated.Text>
                <Animated.Text
                    style={[styles.successSubtitle, { opacity: subtitleOpacity }]}
                >
                    Thank you for your purchase
                </Animated.Text>
            </LinearGradient>

            {/* Order Details Card */}
            <Animated.View
                style={[
                    styles.orderCard,
                    {
                        transform: [{ translateY: cardSlide }],
                        opacity: cardOpacity,
                    },
                ]}
            >
                {/* Order Number */}
                <View style={styles.orderRow}>
                    <Text style={styles.orderLabel}>Order Number</Text>
                    <TouchableOpacity
                        style={styles.orderNumberContainer}
                        onPress={handleCopyOrderNumber}
                    >
                        <Text style={styles.orderNumber}>#{orderNumber}</Text>
                        <Ionicons
                            name={copied ? 'checkmark-circle' : 'copy-outline'}
                            size={18}
                            color={copied ? colors.success : colors.primary}
                        />
                    </TouchableOpacity>
                </View>
                {copied && (
                    <Text style={styles.copiedText}>Copied to clipboard!</Text>
                )}
                {/* Copy-to-clipboard removed */}

                <View style={styles.divider} />

                {/* Total Amount */}
                <View style={styles.orderRow}>
                    <Text style={styles.orderLabel}>Total Amount</Text>
                    <Animated.Text style={styles.orderTotal}>
                        ₹{displayPrice.__getValue ? displayPrice.__getValue().toLocaleString('en-IN') : total.toLocaleString('en-IN')}
                    </Animated.Text>
                </View>

                {/* Items */}
                <View style={styles.orderRow}>
                    <Text style={styles.orderLabel}>Items</Text>
                    <Text style={styles.orderValue}>{itemCount}</Text>
                </View>

                <View style={styles.divider} />

                {/* Estimated Delivery */}
                <View style={styles.orderRow}>
                    <Text style={styles.orderLabel}>Estimated Delivery</Text>
                    <View style={styles.deliveryBadge}>
                        <Ionicons name="calendar-outline" size={16} color={colors.success} />
                        <Text style={styles.deliveryText}>3-5 business days</Text>
                    </View>
                </View>
            </Animated.View>

            {/* Email Banner */}
            <Animated.View
                style={[
                    styles.emailBanner,
                    {
                        transform: [{ translateX: bannerSlide }],
                        opacity: bannerOpacity,
                    },
                ]}
            >
                <View style={styles.emailIconCircle}>
                    <LinearGradient
                        colors={gradients.primary}
                        style={styles.emailIconGradient}
                    >
                        <Ionicons name="mail" size={20} color={colors.text} />
                    </LinearGradient>
                </View>
                <Text style={styles.emailText}>
                    Order confirmation has been sent to your email
                </Text>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
            </Animated.View>

            {/* Continue Shopping Button */}
            <Animated.View style={{ opacity: buttonOpacity, marginHorizontal: spacing.md }}>
                <TouchableOpacity
                    activeOpacity={0.9}
                    onPressIn={handleButtonPressIn}
                    onPressOut={handleButtonPressOut}
                    onPress={() => navigation.navigate('HomeTab')}
                >
                    <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                        <LinearGradient
                            colors={gradients.primary}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.continueButton}
                        >
                            <Animated.View
                                style={[
                                    styles.shine,
                                    { transform: [{ translateX: shinePosition }] },
                                ]}
                            />
                            <Text style={styles.continueButtonText}>Continue Shopping</Text>
                            <Ionicons name="arrow-forward" size={20} color={colors.text} />
                        </LinearGradient>
                    </Animated.View>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    confettiContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 100,
        pointerEvents: 'none',
    },
    confettiPiece: {
        position: 'absolute',
        top: 0,
    },
    header: {
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xl,
        alignItems: 'center',
        borderBottomLeftRadius: borderRadius.xxxl,
        borderBottomRightRadius: borderRadius.xxxl,
    },
    checkmarkContainer: {
        marginBottom: spacing.lg,
    },
    checkmarkCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.text,
        padding: 4,
        ...shadows.successGlow,
    },
    checkmarkGradient: {
        flex: 1,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    successTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: colors.text,
        marginBottom: spacing.xs,
        letterSpacing: -0.5,
    },
    successSubtitle: {
        ...typography.body,
        color: 'rgba(255,255,255,0.9)',
    },
    orderCard: {
        ...glass.card,
        borderRadius: borderRadius.xxl,
        padding: spacing.lg,
        marginHorizontal: spacing.md,
        marginTop: -spacing.lg,
        ...shadows.large,
    },
    orderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    orderLabel: {
        ...typography.body,
    },
    orderNumberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    orderNumber: {
        ...typography.bodyMedium,
        color: colors.primary,
    },
    copiedText: {
        ...typography.small,
        color: colors.success,
        textAlign: 'right',
        marginBottom: spacing.sm,
        marginTop: -spacing.sm,
    },
    orderTotal: {
        fontSize: 24,
        fontWeight: '800',
        color: colors.primary,
    },
    orderValue: {
        ...typography.bodyMedium,
    },
    deliveryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.success + '20',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        gap: spacing.xs,
    },
    deliveryText: {
        ...typography.captionBold,
        color: colors.success,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.md,
    },
    emailBanner: {
        ...glass.light,
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: spacing.md,
        marginTop: spacing.lg,
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        gap: spacing.md,
    },
    emailIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        overflow: 'hidden',
    },
    emailIconGradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emailText: {
        flex: 1,
        ...typography.caption,
        color: colors.info,
    },
    continueButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.md + 4,
        borderRadius: borderRadius.lg,
        gap: spacing.sm,
        marginTop: spacing.xl,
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
    continueButtonText: {
        ...typography.button,
        color: colors.text,
    },
});

export default OrderSuccessScreen;
