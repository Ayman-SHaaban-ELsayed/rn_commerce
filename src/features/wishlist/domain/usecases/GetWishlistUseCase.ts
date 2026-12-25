import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';
import {WishlistRepository} from '@/features/wishlist/domain/repositories/WishlistRepository.ts';

export class GetWishlistUseCase {
  constructor(private readonly repository: WishlistRepository) {}

  execute(): Promise<Product[]> {
    return this.repository.getWishlist();
  }
}
