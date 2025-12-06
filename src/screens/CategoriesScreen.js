import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import CategoryTabs from '../components/CategoryTabs';
import ItemCard from '../components/ItemCard';
import { products, categories } from '../data/products';
import { colors, spacing, typography, borderRadius } from '../styles/globalStyles';

const CategoriesScreen = ({ navigation }) => {
    const [activeCategory, setActiveCategory] = useState('Electronics');
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        const filtered = products.filter(product => product.category === activeCategory);
        setFilteredProducts(filtered);
    }, [activeCategory]);

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <LinearGradient
                colors={[colors.gradientStart, colors.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.headerGradient}
            >
                <Text style={styles.headerTitle}>Categories</Text>
                <Text style={styles.headerSubtitle}>Browse by category</Text>
            </LinearGradient>
            <View style={styles.tabsContainer}>
                <CategoryTabs
                    categories={categories.filter(cat => cat !== 'All')}
                    activeCategory={activeCategory}
                    onSelectCategory={setActiveCategory}
                />
            </View>
            <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{activeCategory}</Text>
                <Text style={styles.productCount}>
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                </Text>
            </View>
        </View>
    );

    const renderItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <ItemCard item={item} />
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                ListHeaderComponent={renderHeader}
                data={filteredProducts}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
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
    headerGradient: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.xl,
        paddingBottom: spacing.xl,
        borderBottomLeftRadius: borderRadius.xl,
        borderBottomRightRadius: borderRadius.xl,
    },
    headerTitle: {
        fontSize: 36,
        fontWeight: '800',
        color: colors.surface,
        marginBottom: spacing.xs,
        letterSpacing: -1,
    },
    headerSubtitle: {
        fontSize: 16,
        color: colors.surface,
        opacity: 0.9,
        fontWeight: '500',
    },
    tabsContainer: {
        marginTop: spacing.md,
    },
    categoryInfo: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    categoryName: {
        ...typography.h2,
    },
    productCount: {
        ...typography.body,
        color: colors.textSecondary,
    },
    listContent: {
        paddingHorizontal: spacing.xs,
        paddingBottom: 120,
    },
    itemContainer: {
        flex: 1,
        maxWidth: '50%',
    },
});

export default CategoriesScreen;
