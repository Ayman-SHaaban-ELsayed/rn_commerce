import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';
import {
  addToWishlistApi,
  fetchWishlistApi,
  removeFromWishlistApi,
} from '@/features/wishlist/data/datasources/wishlistApi.ts';
import {mapWishlistProduct} from '@/features/wishlist/data/mappers/wishlistMapper.ts';
import {
  WishlistActionResult,
  WishlistRepository,
} from '@/features/wishlist/domain/repositories/WishlistRepository.ts';

export class WishlistRepositoryImpl implements WishlistRepository {
  async getWishlist(): Promise<Product[]> {
    const response = await fetchWishlistApi();
    return (response.data ?? []).map(mapWishlistProduct);
  }

  async addToWishlist(productId: string): Promise<WishlistActionResult> {
    const response = await addToWishlistApi(productId);
    return {
      status: response.status,
      message: response.message,
      productIds: response.data ?? [],
    };
  }

  async removeFromWishlist(productId: string): Promise<WishlistActionResult> {
    const response = await removeFromWishlistApi(productId);
    return {
      status: response.status,
      message: response.message,
      productIds: response.data ?? [],
    };
  }
}
