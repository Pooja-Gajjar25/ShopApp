import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/Header';
import { getProductById } from '../data/products';
import { addToCart, selectIsInCart } from '../store/slices/cartSlice';
import {
  selectIsInWishlist,
  toggleWishlist,
} from '../store/slices/wishlistSlice';
import { colors, fonts, radius, shadows, spacing } from '../utils/theme';

export default function ProductDetailScreen({ navigation, route }) {
  const { productId } = route.params;
  const product = getProductById(productId);
  const dispatch = useDispatch();
  const inWishlist = useSelector(selectIsInWishlist(productId));
  const inCart = useSelector(selectIsInCart(productId));
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] ?? colors.primary
  );

  if (!product) {
    return (
      <View style={styles.container}>
        <Header
          title="Not Found"
          showBack
          onBack={() => navigation.goBack()}
          showActions={false}
        />
        <Text style={styles.error}>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ product, selectedColor }));
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <View style={styles.container}>
      <Header
        title="Details"
        showBack
        onBack={() => navigation.goBack()}
        onCartPress={() => navigation.navigate('Cart')}
        onWishlistPress={() => navigation.navigate('Wishlist')}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.category}>{product.category}</Text>
              <Text style={styles.name}>{product.name}</Text>
            </View>
            <Pressable onPress={handleWishlist} hitSlop={12}>
              <Text style={[styles.heart, inWishlist && styles.heartActive]}>
                {inWishlist ? '♥' : '♡'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            <Text style={styles.rating}>★ {product.rating}</Text>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <Text style={styles.sectionTitle}>Color</Text>
          <View style={styles.colors}>
            {product.colors.map((color) => (
              <Pressable
                key={color}
                onPress={() => setSelectedColor(color)}
                style={[
                  styles.colorOption,
                  { backgroundColor: color },
                  selectedColor === color && styles.colorOptionSelected,
                ]}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.cta, inCart && styles.ctaSecondary]}
          onPress={handleAddToCart}
        >
          <Text style={[styles.ctaText, inCart && styles.ctaTextSecondary]}>
            {inCart ? 'Add Another' : 'Add to Cart'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: spacing.xxxl,
  },
  image: {
    width: '100%',
    height: 280,
    backgroundColor: colors.border,
  },
  content: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    marginTop: -spacing.lg,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    ...shadows.card,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleBlock: {
    flex: 1,
    marginRight: spacing.md,
  },
  category: {
    fontSize: fonts.sizes.xs,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  name: {
    fontSize: fonts.sizes.xxl,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xs,
  },
  heart: {
    fontSize: 28,
    color: colors.textMuted,
  },
  heartActive: {
    color: colors.wishlist,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.lg,
  },
  price: {
    fontSize: fonts.sizes.hero,
    fontWeight: '700',
    color: colors.primary,
  },
  rating: {
    fontSize: fonts.sizes.lg,
    color: colors.secondary,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: fonts.sizes.md,
    color: colors.textMuted,
    lineHeight: 22,
  },
  colors: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  colorOption: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: colors.primary,
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cta: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  ctaSecondary: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  ctaText: {
    color: colors.surface,
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
  },
  ctaTextSecondary: {
    color: colors.primary,
  },
  error: {
    textAlign: 'center',
    marginTop: spacing.xxxl,
    color: colors.textMuted,
  },
});
