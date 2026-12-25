import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';

const PRODUCT_IMAGE_BASE_URL =
  'https://ecommerce.routemisr.com/Route-Academy-products/';

function normalizeImageUrl(url?: string): string {
  if (!url) {
    return '';
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${PRODUCT_IMAGE_BASE_URL}${url}`;
}

export function mapWishlistProduct(product: Product): Product {
  const normalizedImages = (product.images ?? []).map(normalizeImageUrl);
  return {
    ...product,
    id: product.id || product._id,
    _id: product._id || product.id,
    imageCover: normalizeImageUrl(product.imageCover),
    images: normalizedImages,
  };
}
