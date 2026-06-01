import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import Header from '../components/Header';
import {
  clearCart,
  selectAmountForFreeDelivery,
  selectCartItems,
  selectCartSubtotal,
  selectHasFreeDelivery,
} from '../store/slices/cartSlice';
import { colors, fonts, radius, spacing } from '../utils/theme';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const hasFreeDelivery = useSelector(selectHasFreeDelivery);
  const amountLeft = useSelector(selectAmountForFreeDelivery);

  return (
    <View style={styles.container}>
      <Header
        title="My Cart"
        showBack
        onBack={() => navigation.goBack()}
        onCartPress={() => {}}
        onWishlistPress={() => navigation.navigate('Wishlist')}
      />

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Browse products and add items to your cart
          </Text>
          <Pressable
            style={styles.shopBtn}
            onPress={() => navigation.navigate('ProductList')}
          >
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View
            style={[
              styles.deliveryBanner,
              hasFreeDelivery && styles.deliveryBannerSuccess,
            ]}
          >
            <Text
              style={[
                styles.deliveryText,
                hasFreeDelivery && styles.deliveryTextSuccess,
              ]}
            >
              {hasFreeDelivery
                ? '🎉 You qualify for FREE delivery!'
                : `Add $${amountLeft.toFixed(2)} more for FREE delivery`}
            </Text>
          </View>

          <FlatList
            data={items}
            keyExtractor={(item) => item.productId}
            renderItem={({ item }) => <CartItem item={item} />}
          />

          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>
                {hasFreeDelivery ? 'FREE' : '$5.99'}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                $
                {(subtotal + (hasFreeDelivery ? 0 : 5.99)).toFixed(2)}
              </Text>
            </View>

            <Pressable style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Checkout</Text>
            </Pressable>

            <Pressable
              style={styles.clearBtn}
              onPress={() => dispatch(clearCart())}
            >
              <Text style={styles.clearText}>Clear Cart</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  deliveryBanner: {
    margin: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.secondary + '22',
  },
  deliveryBannerSuccess: {
    backgroundColor: colors.freeDelivery,
  },
  deliveryText: {
    fontSize: fonts.sizes.sm,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  deliveryTextSuccess: {
    color: colors.freeDeliveryText,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: fonts.sizes.xl,
    fontWeight: '700',
    color: colors.text,
  },
  emptySubtitle: {
    fontSize: fonts.sizes.md,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  shopBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
  },
  shopBtnText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: fonts.sizes.md,
  },
  summary: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  summaryTitle: {
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: fonts.sizes.md,
    color: colors.textMuted,
  },
  summaryValue: {
    fontSize: fonts.sizes.md,
    color: colors.text,
    fontWeight: '500',
  },
  totalRow: {
    marginTop: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginBottom: spacing.lg,
  },
  totalLabel: {
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
    color: colors.text,
  },
  totalValue: {
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
    color: colors.primary,
  },
  checkoutBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  checkoutText: {
    color: colors.surface,
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
  },
  clearBtn: {
    marginTop: spacing.md,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  clearText: {
    color: colors.danger,
    fontSize: fonts.sizes.sm,
    fontWeight: '600',
  },
});
