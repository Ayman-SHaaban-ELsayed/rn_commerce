import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';

export interface WishlistActionResult {
  status: string;
  message: string;
  productIds: string[];
}

export interface WishlistRepository {
  getWishlist(): Promise<Product[]>;
  addToWishlist(productId: string): Promise<WishlistActionResult>;
  removeFromWishlist(productId: string): Promise<WishlistActionResult>;
}
