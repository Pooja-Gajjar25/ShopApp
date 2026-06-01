import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectIsInCart } from '../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/slices/wishlistSlice';
import { colors, fonts, radius, shadows, spacing } from '../utils/theme';

export default function ProductCard({ product, onPress }) {
  const dispatch = useDispatch();
  const inWishlist = useSelector(selectIsInWishlist(product.id));
  const inCart = useSelector(selectIsInCart(product.id));

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ product, selectedColor: product.colors[0] }));
  };

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.image }} style={styles.image} />
        <Pressable style={styles.wishlistBtn} onPress={handleWishlist} hitSlop={8}>
          <Text style={[styles.heart, inWishlist && styles.heartActive]}>
            {inWishlist ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.rating}>★ {product.rating}</Text>
        </View>

        <Pressable
          style={[styles.cartBtn, inCart && styles.cartBtnActive]}
          onPress={handleAddToCart}
        >
          <Text style={[styles.cartBtnText, inCart && styles.cartBtnTextActive]}>
            {inCart ? 'Added' : 'Add to Cart'}
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    margin: spacing.sm,
    ...shadows.card,
  },
  imageWrap: {
    height: 140,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  wishlistBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    fontSize: 18,
    color: colors.textMuted,
  },
  heartActive: {
    color: colors.wishlist,
  },
  body: {
    padding: spacing.md,
  },
  category: {
    fontSize: fonts.sizes.xs,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: fonts.sizes.md,
    fontWeight: '600',
    color: colors.text,
    minHeight: 40,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  price: {
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
    color: colors.text,
  },
  rating: {
    fontSize: fonts.sizes.sm,
    color: colors.secondary,
    fontWeight: '600',
  },
  cartBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  cartBtnActive: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  cartBtnText: {
    color: colors.surface,
    fontSize: fonts.sizes.sm,
    fontWeight: '600',
  },
  cartBtnTextActive: {
    color: colors.primary,
  },
});
