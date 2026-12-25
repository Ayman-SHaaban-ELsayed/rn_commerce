import axios from 'axios';
import {apiClient} from '@/core/ApiClient.ts';
import {
  GetWishlistResponseDto,
  WishlistMutationResponseDto,
} from '@/features/wishlist/data/models/WishlistResponse.ts';
import {WishlistError} from '@/features/wishlist/domain/errors/WishlistError.ts';

function toWishlistError(error: unknown, fallbackMessage: string): WishlistError {
  if (axios.isAxiosError(error)) {
    const statusCode = error.response?.status;
    const responseData = error.response?.data as
      | {message?: string; statusMsg?: string}
      | undefined;

    if (statusCode === 401) {
      return new WishlistError('Please sign in to access your wishlist', 401);
    }
    if (!error.response) {
      return new WishlistError('Network error. Please check your connection');
    }
    const serverMessage =
      responseData?.message || responseData?.statusMsg || fallbackMessage;
    return new WishlistError(serverMessage, statusCode);
  }

  if (error instanceof Error) {
    return new WishlistError(error.message);
  }
  return new WishlistError(fallbackMessage);
}

export async function fetchWishlistApi(): Promise<GetWishlistResponseDto> {
  try {
    const response = await apiClient.get<GetWishlistResponseDto>('wishlist');
    return response.data;
  } catch (error: unknown) {
    throw toWishlistError(error, 'Failed to load wishlist');
  }
}

export async function addToWishlistApi(
  productId: string,
): Promise<WishlistMutationResponseDto> {
  try {
    const response = await apiClient.post<WishlistMutationResponseDto>(
      'wishlist',
      {productId},
    );
    return response.data;
  } catch (error: unknown) {
    throw toWishlistError(error, 'Failed to add product to wishlist');
  }
}

export async function removeFromWishlistApi(
  productId: string,
): Promise<WishlistMutationResponseDto> {
  try {
    const response = await apiClient.delete<WishlistMutationResponseDto>(
      `wishlist/${productId}`,
    );
    return response.data;
  } catch (error: unknown) {
    throw toWishlistError(error, 'Failed to remove product from wishlist');
  }
}
