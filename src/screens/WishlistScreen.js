import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/Header';
import { addToCart } from '../store/slices/cartSlice';
import {
  removeFromWishlist,
  selectWishlistItems,
} from '../store/slices/wishlistSlice';
import { colors, fonts, radius, shadows, spacing } from '../utils/theme';

function WishlistRow({ item, onPress, onAddToCart, onRemove }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        <View style={styles.actions}>
          <Pressable style={styles.addBtn} onPress={onAddToCart}>
            <Text style={styles.addBtnText}>Add to Cart</Text>
          </Pressable>
          <Pressable onPress={onRemove} hitSlop={8}>
            <Text style={styles.remove}>✕</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

export default function WishlistScreen({ navigation }) {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);

  return (
    <View style={styles.container}>
      <Header
        title="Wishlist"
        showBack
        onBack={() => navigation.goBack()}
        onCartPress={() => navigation.navigate('Cart')}
        onWishlistPress={() => {}}
      />

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>♡</Text>
          <Text style={styles.emptyTitle}>No saved items</Text>
          <Text style={styles.emptySubtitle}>
            Tap the heart on products you love
          </Text>
          <Pressable
            style={styles.shopBtn}
            onPress={() => navigation.navigate('ProductList')}
          >
            <Text style={styles.shopBtnText}>Browse Products</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <WishlistRow
              item={item}
              onPress={() =>
                navigation.navigate('ProductDetail', { productId: item.id })
              }
              onAddToCart={() =>
                dispatch(
                  addToCart({ product: item, selectedColor: item.colors[0] })
                )
              }
              onRemove={() => dispatch(removeFromWishlist(item.id))}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  name: {
    fontSize: fonts.sizes.md,
    fontWeight: '600',
    color: colors.text,
  },
  price: {
    fontSize: fonts.sizes.lg,
    fontWeight: '700',
    color: colors.primary,
    marginTop: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  addBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  addBtnText: {
    color: colors.surface,
    fontSize: fonts.sizes.sm,
    fontWeight: '600',
  },
  remove: {
    fontSize: 18,
    color: colors.textMuted,
    padding: spacing.xs,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  emptyIcon: {
    fontSize: 48,
    color: colors.wishlist,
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
});
