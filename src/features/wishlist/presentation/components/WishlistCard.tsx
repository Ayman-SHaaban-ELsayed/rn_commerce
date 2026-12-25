import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {appColors} from '@/core/appColors.ts';
import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';

interface WishlistCardProps {
  product: Product;
  isRemoving: boolean;
  onRemove: () => void;
  onAddToCart: () => void;
}

export function WishlistCard({
  product,
  isRemoving,
  onRemove,
  onAddToCart,
}: WishlistCardProps) {
  const hasDiscount =
    typeof product.priceAfterDiscount === 'number' &&
    product.priceAfterDiscount > 0;
  const displayPrice = hasDiscount
    ? product.priceAfterDiscount!
    : product.price;
  const subtitle = product.brand?.name
    ? `${product.brand.name}`
    : product.category?.name ?? 'In Stock';

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{uri: product.imageCover}}
          style={styles.productImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>
            {product.title}
          </Text>
          <Pressable
            style={styles.heartButton}
            onPress={onRemove}
            disabled={isRemoving}>
            {isRemoving ? (
              <ActivityIndicator size="small" color={appColors.blue} />
            ) : (
              <Image
                source={require('@assets/icons/favourite_selected.png')}
                style={styles.heartIcon}
                resizeMode="contain"
              />
            )}
          </Pressable>
        </View>

        <View style={styles.middleRow}>
          <View style={styles.colorDot} />
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>
              EGP {displayPrice.toLocaleString('en-US')}
            </Text>
            {hasDiscount && (
              <Text style={styles.oldPrice}>
                EGP {product.price.toLocaleString('en-US')}
              </Text>
            )}
          </View>

          <Pressable style={styles.addToCartButton} onPress={onAddToCart}>
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    height: 113,
    backgroundColor: appColors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(0, 65, 130, 0.3)',
    marginBottom: 16,
    overflow: 'hidden',
  },
  imageContainer: {
    width: 120,
    height: 113,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(0, 65, 130, 0.3)',
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    paddingStart: 12,
    paddingEnd: 10,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: appColors.darkBlue,
  },
  heartButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: appColors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  heartIcon: {
    width: 18,
    height: 18,
    tintColor: appColors.blue,
  },
  middleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2F2929',
    marginEnd: 8,
  },
  subtitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '400',
    color: appColors.darkBlue,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  priceContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 6,
  },
  currentPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: appColors.darkBlue,
  },
  oldPrice: {
    fontSize: 11,
    fontWeight: '400',
    color: 'rgba(6, 0, 79, 0.6)',
    textDecorationLine: 'line-through',
  },
  addToCartButton: {
    backgroundColor: appColors.blue,
    height: 36,
    minWidth: 100,
    paddingHorizontal: 12,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartText: {
    color: appColors.white,
    fontSize: 13,
    fontWeight: '500',
  },
});
