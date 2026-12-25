import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';

export interface GetWishlistResponseDto {
  status: string;
  count: number;
  data: Product[];
}

export interface WishlistMutationResponseDto {
  status: string;
  message: string;
  data: string[];
}
