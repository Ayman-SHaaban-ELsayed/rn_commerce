import {
  WishlistActionResult,
  WishlistRepository,
} from '@/features/wishlist/domain/repositories/WishlistRepository.ts';

export class RemoveFromWishlistUseCase {
  constructor(private readonly repository: WishlistRepository) {}

  execute(productId: string): Promise<WishlistActionResult> {
    return this.repository.removeFromWishlist(productId);
  }
}
