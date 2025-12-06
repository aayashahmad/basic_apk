import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Alert,
    ActivityIndicator,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors, gradients, spacing, typography, borderRadius, shadows, glass, animation } from '../styles/globalStyles';

const BillingScreen = ({ route, navigation }) => {
    const { item, quantity = 1 } = route.params || {};
    const { isLoggedIn, user, login, signup } = useAuth();

    const [isSignup, setIsSignup] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);

    // Auth form
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Address form
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [pincode, setPincode] = useState('');
    const [phone, setPhone] = useState('');
    const [addressFocused, setAddressFocused] = useState(false);

    // Payment
    const [paymentMethod, setPaymentMethod] = useState('upi');

    // Animations
    const lockPulse = useRef(new Animated.Value(1)).current;
    const lockShake = useRef(new Animated.Value(0)).current;
    const headerSlide = useRef(new Animated.Value(-50)).current;
    const headerOpacity = useRef(new Animated.Value(0)).current;
    const cardSlide = useRef(new Animated.Value(30)).current;
    const cardOpacity = useRef(new Animated.Value(0)).current;
    const formSlide = useRef(new Animated.Value(50)).current;
    const formOpacity = useRef(new Animated.Value(0)).current;
    const priceCounter = useRef(new Animated.Value(0)).current;
    const buttonScale = useRef(new Animated.Value(1)).current;
    const shinePosition = useRef(new Animated.Value(-100)).current;

    const subtotal = item ? item.price * quantity : 0;
    const tax = subtotal * 0.18;
    const delivery = subtotal > 500 ? 0 : 40;
    const total = subtotal + tax + delivery;

    useEffect(() => {
        // Entry animations
        Animated.parallel([
            // Header slide in
            Animated.spring(headerSlide, {
                toValue: 0,
                tension: animation.spring.tension,
                friction: animation.spring.friction,
                useNativeDriver: true,
            }),
            Animated.timing(headerOpacity, {
                toValue: 1,
                duration: animation.standard,
                useNativeDriver: true,
            }),
        ]).start();

        // Card slide in (delayed)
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
        }, 200);

        // Form slide in (delayed more)
        setTimeout(() => {
            Animated.parallel([
                Animated.spring(formSlide, {
                    toValue: 0,
                    tension: animation.spring.tension,
                    friction: animation.spring.friction,
                    useNativeDriver: true,
                }),
                Animated.timing(formOpacity, {
                    toValue: 1,
                    duration: animation.standard,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 400);

        // Lock shake animation
        Animated.sequence([
            Animated.delay(300),
            Animated.timing(lockShake, {
                toValue: 10,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(lockShake, {
                toValue: -10,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(lockShake, {
                toValue: 10,
                duration: 50,
                useNativeDriver: true,
            }),
            Animated.timing(lockShake, {
                toValue: 0,
                duration: 50,
                useNativeDriver: true,
            }),
        ]).start();

        // Lock pulse animation (continuous)
        const pulseAnimation = Animated.loop(
            Animated.sequence([
                Animated.timing(lockPulse, {
                    toValue: 1.1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(lockPulse, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        );
        pulseAnimation.start();

        // Price counter animation
        Animated.timing(priceCounter, {
            toValue: total,
            duration: 1500,
            useNativeDriver: false,
        }).start();

        // Button shine animation (continuous)
        const shineAnimation = Animated.loop(
            Animated.sequence([
                Animated.timing(shinePosition, {
                    toValue: 400,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.delay(1000),
                Animated.timing(shinePosition, {
                    toValue: -100,
                    duration: 0,
                    useNativeDriver: true,
                }),
            ])
        );
        shineAnimation.start();

        return () => {
            pulseAnimation.stop();
            shineAnimation.stop();
        };
    }, []);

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

    const handleAuth = () => {
        if (isSignup) {
            if (!name || !email || !password) {
                Alert.alert('Error', 'Please fill all fields');
                return;
            }
            signup({ name, email });
        } else {
            if (!email || !password) {
                Alert.alert('Error', 'Please fill all fields');
                return;
            }
            login({ name: 'User', email });
        }
    };

    const handlePlaceOrder = () => {
        if (!address || !city || !pincode || !phone) {
            Alert.alert('Error', 'Please fill in all delivery details');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigation.navigate('OrderSuccess', {
                orderDetails: {
                    orderNumber: `ORD${Date.now().toString().slice(-8)}`,
                    total,
                    itemCount: 1,
                    itemName: item.title,
                },
            });
        }, 2000);
    };

    const getPasswordStrength = () => {
        if (password.length === 0) return 0;
        if (password.length < 4) return 0.25;
        if (password.length < 6) return 0.5;
        if (password.length < 8) return 0.75;
        return 1;
    };

    const getPasswordStrengthColor = () => {
        const strength = getPasswordStrength();
        if (strength <= 0.25) return colors.error;
        if (strength <= 0.5) return colors.warning;
        if (strength <= 0.75) return colors.warning;
        return colors.success;
    };

    const displayPrice = priceCounter.interpolate({
        inputRange: [0, total],
        outputRange: ['0', total.toFixed(2)],
    });

    if (!isLoggedIn) {
        return (
            <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
                {/* Animated Header */}
                <Animated.View
                    style={[
                        styles.headerWrapper,
                        {
                            transform: [{ translateY: headerSlide }],
                            opacity: headerOpacity,
                        },
                    ]}
                >
                    <LinearGradient
                        colors={gradients.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.header}
                    >
                        <Animated.View
                            style={[
                                styles.lockContainer,
                                {
                                    transform: [
                                        { scale: lockPulse },
                                        { translateX: lockShake },
                                    ],
                                },
                            ]}
                        >
                            <View style={styles.lockCircle}>
                                <Ionicons name="lock-closed" size={32} color={colors.primary} />
                            </View>
                        </Animated.View>
                        <Text style={styles.headerTitle}>Login Required</Text>
                        <Text style={styles.headerSubtitle}>
                            {quantity} × {item?.title} • ₹{total.toLocaleString('en-IN')}
                        </Text>
                    </LinearGradient>
                </Animated.View>

                {/* Order Summary Card */}
                <Animated.View
                    style={[
                        styles.section,
                        {
                            transform: [{ translateY: cardSlide }],
                            opacity: cardOpacity,
                        },
                    ]}
                >
                    <Text style={styles.sectionTitle}>Your Order</Text>
                    <View style={styles.glassCard}>
                        <View style={styles.orderItem}>
                            <View style={styles.productIcon}>
                                <LinearGradient
                                    colors={gradients.primary}
                                    style={styles.productIconGradient}
                                >
                                    <Text style={styles.productEmoji}>{item?.emoji}</Text>
                                </LinearGradient>
                            </View>
                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>{item?.title}</Text>
                                <View style={styles.qtyBadge}>
                                    <Text style={styles.qtyText}>Qty: {quantity}</Text>
                                </View>
                            </View>
                            <View style={styles.priceContainer}>
                                <Text style={styles.priceLabel}>Price</Text>
                                <Text style={styles.priceValue}>
                                    ₹{subtotal.toLocaleString('en-IN')}
                                </Text>
                            </View>
                        </View>
                    </View>
                </Animated.View>

                {/* Login Form */}
                <Animated.View
                    style={[
                        styles.section,
                        {
                            transform: [{ translateY: formSlide }],
                            opacity: formOpacity,
                        },
                    ]}
                >
                    <Text style={styles.sectionTitle}>
                        {isSignup ? 'Create Account' : 'Login to Continue'}
                    </Text>

                    {isSignup && (
                        <View style={styles.inputWrapper}>
                            <View style={[styles.inputContainer, styles.inputDefault]}>
                                <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Full Name"
                                    value={name}
                                    onChangeText={setName}
                                    placeholderTextColor={colors.textTertiary}
                                />
                            </View>
                        </View>
                    )}

                    <View style={styles.inputWrapper}>
                        <View
                            style={[
                                styles.inputContainer,
                                emailFocused ? styles.inputFocused : styles.inputDefault,
                            ]}
                        >
                            <Ionicons
                                name="mail-outline"
                                size={20}
                                color={emailFocused ? colors.primary : colors.textSecondary}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="Email Address"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                placeholderTextColor={colors.textTertiary}
                                onFocus={() => setEmailFocused(true)}
                                onBlur={() => setEmailFocused(false)}
                            />
                            {email.includes('@') && email.includes('.') && (
                                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                            )}
                        </View>
                    </View>

                    <View style={styles.inputWrapper}>
                        <View
                            style={[
                                styles.inputContainer,
                                passwordFocused ? styles.inputFocused : styles.inputDefault,
                            ]}
                        >
                            <Ionicons
                                name="lock-closed-outline"
                                size={20}
                                color={passwordFocused ? colors.primary : colors.textSecondary}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                placeholderTextColor={colors.textTertiary}
                                onFocus={() => setPasswordFocused(true)}
                                onBlur={() => setPasswordFocused(false)}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <Ionicons
                                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                    size={20}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>
                        {password.length > 0 && (
                            <View style={styles.strengthContainer}>
                                <View style={styles.strengthBar}>
                                    <View
                                        style={[
                                            styles.strengthFill,
                                            {
                                                width: `${getPasswordStrength() * 100}%`,
                                                backgroundColor: getPasswordStrengthColor(),
                                            },
                                        ]}
                                    />
                                </View>
                                <Text style={[styles.strengthText, { color: getPasswordStrengthColor() }]}>
                                    {getPasswordStrength() <= 0.25 && 'Weak'}
                                    {getPasswordStrength() > 0.25 && getPasswordStrength() <= 0.5 && 'Fair'}
                                    {getPasswordStrength() > 0.5 && getPasswordStrength() <= 0.75 && 'Good'}
                                    {getPasswordStrength() > 0.75 && 'Strong'}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Login Button with Shine */}
                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPressIn={handleButtonPressIn}
                        onPressOut={handleButtonPressOut}
                        onPress={handleAuth}
                    >
                        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                            <LinearGradient
                                colors={gradients.primary}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.primaryButton}
                            >
                                <Animated.View
                                    style={[
                                        styles.shine,
                                        { transform: [{ translateX: shinePosition }] },
                                    ]}
                                />
                                <Text style={styles.primaryButtonText}>
                                    {isSignup ? 'Sign Up & Continue' : 'Login & Continue'}
                                </Text>
                                <Ionicons name="arrow-forward" size={20} color={colors.text} />
                            </LinearGradient>
                        </Animated.View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.switchAuth}
                        onPress={() => setIsSignup(!isSignup)}
                    >
                        <Text style={styles.switchText}>
                            {isSignup
                                ? 'Already have an account? '
                                : "Don't have an account? "}
                        </Text>
                        <Text style={styles.switchLink}>
                            {isSignup ? 'Login' : 'Sign Up'}
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </ScrollView>
        );
    }

    // Logged in - Checkout View
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <LinearGradient
                colors={gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <Text style={styles.headerEmoji}>🛍️</Text>
                <Text style={styles.headerTitle}>Checkout</Text>
                <Text style={styles.headerSubtitle}>
                    {quantity} × {item?.title}
                </Text>
            </LinearGradient>

            {/* Order Summary */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Order Summary</Text>
                <View style={styles.glassCard}>
                    <View style={styles.orderItem}>
                        <View style={styles.productIcon}>
                            <LinearGradient
                                colors={gradients.primary}
                                style={styles.productIconGradient}
                            >
                                <Text style={styles.productEmoji}>{item?.emoji}</Text>
                            </LinearGradient>
                        </View>
                        <View style={styles.productInfo}>
                            <Text style={styles.productName}>{item?.title}</Text>
                            <View style={styles.qtyBadge}>
                                <Text style={styles.qtyText}>Qty: {quantity}</Text>
                            </View>
                        </View>
                        <Text style={styles.itemPrice}>₹{subtotal.toLocaleString('en-IN')}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>₹{subtotal.toLocaleString('en-IN')}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>GST (18%)</Text>
                        <Text style={styles.summaryValue}>₹{tax.toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Delivery</Text>
                        <Text style={[styles.summaryValue, delivery === 0 && styles.freeText]}>
                            {delivery === 0 ? 'FREE' : `₹${delivery}`}
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>₹{total.toLocaleString('en-IN')}</Text>
                    </View>
                </View>
            </View>

            {/* Delivery Address */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Delivery Address</Text>
                <View style={styles.glassCard}>
                    <View
                        style={[
                            styles.inputContainer,
                            addressFocused ? styles.inputFocused : styles.inputDefault,
                        ]}
                    >
                        <Ionicons name="home-outline" size={20} color={colors.textSecondary} />
                        <TextInput
                            style={styles.input}
                            placeholder="Full Address"
                            value={address}
                            onChangeText={setAddress}
                            placeholderTextColor={colors.textTertiary}
                            onFocus={() => setAddressFocused(true)}
                            onBlur={() => setAddressFocused(false)}
                        />
                    </View>
                    <View style={styles.inputRow}>
                        <View style={[styles.inputContainer, styles.inputDefault, { flex: 1 }]}>
                            <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
                            <TextInput
                                style={styles.input}
                                placeholder="City"
                                value={city}
                                onChangeText={setCity}
                                placeholderTextColor={colors.textTertiary}
                            />
                        </View>
                        <View style={{ width: spacing.sm }} />
                        <View style={[styles.inputContainer, styles.inputDefault, { flex: 1 }]}>
                            <Ionicons name="map-outline" size={20} color={colors.textSecondary} />
                            <TextInput
                                style={styles.input}
                                placeholder="Pincode"
                                value={pincode}
                                onChangeText={setPincode}
                                keyboardType="number-pad"
                                placeholderTextColor={colors.textTertiary}
                            />
                        </View>
                    </View>
                    <View style={[styles.inputContainer, styles.inputDefault]}>
                        <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
                        <TextInput
                            style={styles.input}
                            placeholder="Phone Number"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            placeholderTextColor={colors.textTertiary}
                        />
                    </View>
                </View>
            </View>

            {/* Payment Method */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Payment Method</Text>
                <View style={styles.glassCard}>
                    {['upi', 'card', 'cod'].map((method) => (
                        <TouchableOpacity
                            key={method}
                            style={[
                                styles.paymentOption,
                                paymentMethod === method && styles.paymentActive,
                            ]}
                            onPress={() => setPaymentMethod(method)}
                        >
                            <View style={[
                                styles.radioOuter,
                                paymentMethod === method && styles.radioOuterActive,
                            ]}>
                                {paymentMethod === method && <View style={styles.radioInner} />}
                            </View>
                            <Ionicons
                                name={
                                    method === 'upi' ? 'phone-portrait-outline' :
                                        method === 'card' ? 'card-outline' : 'cash-outline'
                                }
                                size={22}
                                color={paymentMethod === method ? colors.primary : colors.textSecondary}
                            />
                            <Text style={[
                                styles.paymentText,
                                paymentMethod === method && styles.paymentTextActive,
                            ]}>
                                {method === 'upi' ? 'UPI Payment' :
                                    method === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Place Order Button */}
            <TouchableOpacity
                activeOpacity={0.9}
                onPressIn={handleButtonPressIn}
                onPressOut={handleButtonPressOut}
                onPress={handlePlaceOrder}
                disabled={loading}
            >
                <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                    <LinearGradient
                        colors={gradients.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={[styles.primaryButton, styles.placeOrderBtn]}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.text} />
                        ) : (
                            <>
                                <Text style={styles.primaryButtonText}>Place Order</Text>
                                <Ionicons name="arrow-forward" size={20} color={colors.text} />
                            </>
                        )}
                    </LinearGradient>
                </Animated.View>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        paddingBottom: 120,
    },
    headerWrapper: {
        marginHorizontal: spacing.md,
    },
    header: {
        paddingHorizontal: spacing.xl,
        paddingTop: spacing.xl,
        paddingBottom: spacing.xl,
        borderRadius: borderRadius.xxl,
        alignItems: 'center',
        marginTop: spacing.md,
        ...shadows.large,
    },
    lockContainer: {
        marginBottom: spacing.md,
    },
    lockCircle: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: colors.text,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.primaryGlow,
    },
    headerEmoji: {
        fontSize: 56,
        marginBottom: spacing.sm,
    },
    headerTitle: {
        ...typography.h2,
        color: colors.text,
        marginBottom: spacing.xs,
    },
    headerSubtitle: {
        ...typography.body,
        color: 'rgba(255,255,255,0.9)',
    },
    section: {
        marginHorizontal: spacing.md,
        marginTop: spacing.xl,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.md,
        marginLeft: spacing.xs,
    },
    glassCard: {
        ...glass.card,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        ...shadows.medium,
    },
    orderItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    productIcon: {
        marginRight: spacing.md,
    },
    productIconGradient: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.primaryGlow,
    },
    productEmoji: {
        fontSize: 28,
    },
    productInfo: {
        flex: 1,
    },
    productName: {
        ...typography.h4,
        marginBottom: spacing.xs,
    },
    qtyBadge: {
        backgroundColor: colors.primary + '30',
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
        borderRadius: borderRadius.full,
        alignSelf: 'flex-start',
    },
    qtyText: {
        ...typography.small,
        color: colors.primary,
        fontWeight: '600',
    },
    priceContainer: {
        alignItems: 'flex-end',
    },
    priceLabel: {
        ...typography.small,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 2,
    },
    priceValue: {
        ...typography.price,
        color: colors.primary,
    },
    itemPrice: {
        ...typography.h4,
        color: colors.primary,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.md,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    summaryLabel: {
        ...typography.body,
    },
    summaryValue: {
        ...typography.bodyMedium,
    },
    freeText: {
        color: colors.success,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        ...typography.h3,
    },
    totalValue: {
        ...typography.h2,
        color: colors.primary,
    },
    inputWrapper: {
        marginBottom: spacing.md,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm + 4,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.sm,
        gap: spacing.sm,
    },
    inputDefault: {
        ...glass.input,
    },
    inputFocused: {
        ...glass.inputFocused,
        ...shadows.primaryGlow,
    },
    input: {
        flex: 1,
        ...typography.body,
        color: colors.text,
    },
    inputRow: {
        flexDirection: 'row',
    },
    strengthContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginTop: spacing.xs,
    },
    strengthBar: {
        flex: 1,
        height: 4,
        backgroundColor: colors.backgroundLight,
        borderRadius: 2,
        overflow: 'hidden',
    },
    strengthFill: {
        height: '100%',
        borderRadius: 2,
    },
    strengthText: {
        ...typography.small,
        fontWeight: '600',
    },
    primaryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.md + 2,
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
    primaryButtonText: {
        ...typography.button,
        color: colors.text,
    },
    placeOrderBtn: {
        marginHorizontal: spacing.md,
        marginTop: spacing.lg,
    },
    switchAuth: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing.lg,
    },
    switchText: {
        ...typography.body,
    },
    switchLink: {
        ...typography.bodyMedium,
        color: colors.primary,
    },
    paymentOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.sm,
        borderRadius: borderRadius.md,
        gap: spacing.md,
        marginBottom: spacing.xs,
    },
    paymentActive: {
        backgroundColor: colors.primary + '15',
    },
    radioOuter: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: colors.textSecondary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioOuterActive: {
        borderColor: colors.primary,
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: colors.primary,
    },
    paymentText: {
        ...typography.bodyMedium,
        color: colors.textSecondary,
    },
    paymentTextActive: {
        color: colors.text,
    },
});

export default BillingScreen;
