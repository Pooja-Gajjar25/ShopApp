import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from '../store/slices/cartSlice';
import { colors, fonts, radius, spacing } from '../utils/theme';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { product, quantity, selectedColor, productId } = item;

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Pressable
            onPress={() => dispatch(removeFromCart(productId))}
            hitSlop={8}
            style={styles.removeBtn}
          >
            <Text style={styles.removeText}>Remove</Text>
          </Pressable>
        </View>
        <View style={styles.colorRow}>
          <View
            style={[styles.colorDot, { backgroundColor: selectedColor }]}
          />
          <Text style={styles.colorLabel}>Selected color</Text>
        </View>
        <Text style={styles.price}>
          ${(product.price * quantity).toFixed(2)}
        </Text>
      </View>

      <View style={styles.qtyControls}>
        <Pressable
          style={styles.qtyBtn}
          onPress={() => dispatch(decrementQuantity(productId))}
        >
          <Text style={styles.qtyBtnText}>−</Text>
        </Pressable>
        <Text style={styles.qty}>{quantity}</Text>
        <Pressable
          style={styles.qtyBtn}
          onPress={() => dispatch(incrementQuantity(productId))}
        >
          <Text style={styles.qtyBtnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  details: {
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  name: {
    flex: 1,
    fontSize: fonts.sizes.md,
    fontWeight: '600',
    color: colors.text,
    marginRight: spacing.sm,
  },
  removeBtn: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  removeText: {
    fontSize: fonts.sizes.xs,
    fontWeight: '600',
    color: colors.danger,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
  },
  colorLabel: {
    fontSize: fonts.sizes.xs,
    color: colors.textMuted,
  },
  price: {
    fontSize: fonts.sizes.md,
    fontWeight: '700',
    color: colors.primary,
    marginTop: spacing.xs,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: spacing.xs,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
  },
  qtyBtnText: {
    fontSize: fonts.sizes.lg,
    fontWeight: '600',
    color: colors.primary,
  },
  qty: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: fonts.sizes.md,
    fontWeight: '600',
    color: colors.text,
  },
});
