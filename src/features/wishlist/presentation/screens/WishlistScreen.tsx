import {useCallback, useEffect} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import {useAppDispatch, useAppSelector} from '@/AppStore.ts';
import {appColors} from '@/core/appColors.ts';
import {appTextStyles} from '@/core/AppTextStyles.ts';
import {addToCart} from '@/features/cart/cart_slice/CartSlice.ts';
import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';
import SearchBarAndCardRow from '@/features/commerce/screens/main_tabs/tabs/home_tab/components/SearchBarAndCardRow.tsx';
import {WishlistCard} from '@/features/wishlist/presentation/components/WishlistCard.tsx';
import {
  fetchWishlist,
  removeProductFromWishlist,
  selectWishlistError,
  selectWishlistItems,
  selectWishlistLoading,
} from '@/features/wishlist/presentation/slice/WishlistSlice.ts';

export default function WishlistScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectWishlistItems);
  const loading = useAppSelector(selectWishlistLoading);
  const error = useAppSelector(selectWishlistError);
  const pendingIds = useAppSelector(state => state.wishlist.pendingIds);

  const loadWishlist = useCallback(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  const handleRemove = async (product: Product) => {
    const productId = product.id || product._id;
    const result = await dispatch(removeProductFromWishlist(productId));
    if (removeProductFromWishlist.fulfilled.match(result)) {
      Toast.show({
        type: 'success',
        text1: 'Removed from wishlist',
        text2: product.title,
      });
    } else {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: result.payload ?? 'Failed to remove product from wishlist',
      });
    }
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
    Toast.show({
      type: 'success',
      text1: 'Added to cart',
      text2: product.title,
    });
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require('@assets/icons/route_logo.png')}
      />
      <SearchBarAndCardRow />

      {loading && items.length === 0 ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={appColors.blue} />
        </View>
      ) : error && items.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={loadWishlist}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={appTextStyles.darkBlueMedium18}>
            Your wishlist is empty
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.id || item._id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={loadWishlist}
              colors={[appColors.blue]}
              tintColor={appColors.blue}
            />
          }
          renderItem={({item}) => {
            const productId = item.id || item._id;
            return (
              <WishlistCard
                product={item}
                isRemoving={pendingIds.includes(productId)}
                onRemove={() => handleRemove(item)}
                onAddToCart={() => handleAddToCart(item)}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.white,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  logo: {
    marginStart: 5,
  },
  listContent: {
    paddingTop: 20,
    paddingBottom: 24,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 14,
  },
  errorText: {
    fontSize: 15,
    fontWeight: '500',
    color: appColors.red,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: appColors.blue,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 15,
  },
  retryText: {
    color: appColors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
