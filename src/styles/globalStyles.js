// Enhanced Global Styles with Animations Support

export const colors = {
    // Primary Gradients
    primary: '#8B5CF6',
    primaryLight: '#A78BFA',
    primaryDark: '#7C3AED',
    accent: '#EC4899',
    accentLight: '#F472B6',

    // Gradient definitions
    gradientStart: '#8B5CF6',
    gradientEnd: '#EC4899',
    gradientBlueStart: '#3B82F6',
    gradientBlueEnd: '#06B6D4',
    gradientGreenStart: '#10B981',
    gradientGreenEnd: '#14B8A6',
    gradientRedStart: '#EF4444',
    gradientRedEnd: '#DC2626',
    gradientOrangeStart: '#F59E0B',
    gradientOrangeEnd: '#F97316',

    // Background Colors
    background: '#0F172A',
    backgroundDark: '#1E293B',
    backgroundLight: '#334155',
    surface: 'rgba(30, 41, 59, 0.85)',
    surfaceSolid: '#1E293B',

    // Glass morphism
    glass: 'rgba(30, 41, 59, 0.7)',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
    glassLight: 'rgba(255, 255, 255, 0.05)',

    // Text Colors
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    textMuted: '#475569',

    // Status Colors
    success: '#10B981',
    successLight: '#D1FAE5',
    successGlow: 'rgba(16, 185, 129, 0.3)',
    error: '#EF4444',
    errorLight: '#FEE2E2',
    errorGlow: 'rgba(239, 68, 68, 0.3)',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    warningGlow: 'rgba(245, 158, 11, 0.3)',
    info: '#3B82F6',
    infoLight: '#DBEAFE',
    infoGlow: 'rgba(59, 130, 246, 0.3)',

    // Border Colors
    border: '#334155',
    borderLight: '#475569',
    borderGlow: 'rgba(139, 92, 246, 0.5)',

    // Special
    overlay: 'rgba(0, 0, 0, 0.5)',
    shimmer: 'rgba(255, 255, 255, 0.1)',
};

export const gradients = {
    primary: [colors.gradientStart, colors.gradientEnd],
    primaryVertical: [colors.primary, colors.accent],
    blue: [colors.gradientBlueStart, colors.gradientBlueEnd],
    green: [colors.gradientGreenStart, colors.gradientGreenEnd],
    red: [colors.gradientRedStart, colors.gradientRedEnd],
    orange: [colors.gradientOrangeStart, colors.gradientOrangeEnd],
    dark: [colors.background, colors.backgroundDark],
    glass: ['rgba(30, 41, 59, 0.9)', 'rgba(30, 41, 59, 0.7)'],
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

export const typography = {
    // Headings
    h1: {
        fontSize: 36,
        fontWeight: '800',
        color: colors.text,
        letterSpacing: -1,
        lineHeight: 44,
    },
    h2: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.text,
        letterSpacing: -0.5,
        lineHeight: 36,
    },
    h3: {
        fontSize: 22,
        fontWeight: '700',
        color: colors.text,
        letterSpacing: -0.3,
        lineHeight: 28,
    },
    h4: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        lineHeight: 24,
    },
    // Body text
    body: {
        fontSize: 16,
        fontWeight: '400',
        color: colors.textSecondary,
        lineHeight: 24,
    },
    bodyMedium: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.text,
        lineHeight: 24,
    },
    bodyLarge: {
        fontSize: 18,
        fontWeight: '400',
        color: colors.textSecondary,
        lineHeight: 28,
    },
    // Small text
    caption: {
        fontSize: 14,
        fontWeight: '400',
        color: colors.textSecondary,
        lineHeight: 20,
    },
    captionBold: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
        lineHeight: 20,
    },
    small: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.textTertiary,
        lineHeight: 16,
    },
    // Special
    button: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    price: {
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    priceSmall: {
        fontSize: 20,
        fontWeight: '700',
    },
};

export const borderRadius = {
    xs: 6,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    full: 9999,
};

export const shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 10,
    },
    floating: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 24,
        elevation: 15,
    },
    // Colored glows
    primaryGlow: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    accentGlow: {
        shadowColor: colors.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    successGlow: {
        shadowColor: colors.success,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    errorGlow: {
        shadowColor: colors.error,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    warningGlow: {
        shadowColor: colors.warning,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
};

// Glassmorphism presets
export const glass = {
    dark: {
        backgroundColor: colors.glass,
        borderWidth: 1,
        borderColor: colors.glassBorder,
    },
    light: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    card: {
        backgroundColor: 'rgba(30, 41, 59, 0.85)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    input: {
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        borderWidth: 1.5,
        borderColor: 'rgba(148, 163, 184, 0.2)',
    },
    inputFocused: {
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        borderWidth: 2,
        borderColor: colors.primary,
    },
};

// Animation timings
export const animation = {
    quick: 150,
    standard: 300,
    slow: 500,
    spring: {
        tension: 120,
        friction: 14,
    },
    bounce: {
        tension: 180,
        friction: 12,
    },
};

// Common component styles
export const commonStyles = {
    screenContainer: {
        flex: 1,
        backgroundColor: colors.background,
    },
    gradientButton: {
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.xl,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    gradientButtonText: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    glassCard: {
        ...glass.card,
        borderRadius: borderRadius.xl,
        padding: spacing.lg,
        ...shadows.medium,
    },
    badge: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.backgroundDark,
        alignItems: 'center',
        justifyContent: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.md,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    spaceBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
};
