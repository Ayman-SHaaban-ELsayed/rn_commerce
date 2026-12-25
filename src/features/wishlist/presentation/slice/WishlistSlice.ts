import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {RootState} from '@/AppStore.ts';
import {Product} from '@/features/commerce/models/products_response/ProductsResponse.ts';
import {WishlistRepositoryImpl} from '@/features/wishlist/data/repositories/WishlistRepositoryImpl.ts';
import {AddToWishlistUseCase} from '@/features/wishlist/domain/usecases/AddToWishlistUseCase.ts';
import {GetWishlistUseCase} from '@/features/wishlist/domain/usecases/GetWishlistUseCase.ts';
import {RemoveFromWishlistUseCase} from '@/features/wishlist/domain/usecases/RemoveFromWishlistUseCase.ts';

const repository = new WishlistRepositoryImpl();
const getWishlistUseCase = new GetWishlistUseCase(repository);
const addToWishlistUseCase = new AddToWishlistUseCase(repository);
const removeFromWishlistUseCase = new RemoveFromWishlistUseCase(repository);

interface WishlistState {
  items: Product[];
  wishlistIds: string[];
  loading: boolean;
  error: string | null;
  pendingIds: string[];
}

const initialState: WishlistState = {
  items: [],
  wishlistIds: [],
  loading: false,
  error: null,
  pendingIds: [],
};

export const fetchWishlist = createAsyncThunk<
  Product[],
  void,
  {rejectValue: string}
>('wishlist/fetchWishlist', async (_, {rejectWithValue}) => {
  try {
    return await getWishlistUseCase.execute();
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to load wishlist';
    return rejectWithValue(message);
  }
});

export const addProductToWishlist = createAsyncThunk<
  {product: Product; productIds: string[]; message: string},
  Product,
  {rejectValue: string}
>('wishlist/addProduct', async (product, {rejectWithValue}) => {
  try {
    const productId = product.id || product._id;
    const result = await addToWishlistUseCase.execute(productId);
    return {
      product,
      productIds: result.productIds,
      message: result.message,
    };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to add product to wishlist';
    return rejectWithValue(message);
  }
});

export const removeProductFromWishlist = createAsyncThunk<
  {productId: string; productIds: string[]; message: string},
  string,
  {rejectValue: string}
>('wishlist/removeProduct', async (productId, {rejectWithValue}) => {
  try {
    const result = await removeFromWishlistUseCase.execute(productId);
    return {
      productId,
      productIds: result.productIds,
      message: result.message,
    };
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to remove product from wishlist';
    return rejectWithValue(message);
  }
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlistError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchWishlist.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.wishlistIds = action.payload.map(item => item.id || item._id);
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load wishlist';
      })
      .addCase(addProductToWishlist.pending, (state, action) => {
        const productId = action.meta.arg.id || action.meta.arg._id;
        if (!state.pendingIds.includes(productId)) {
          state.pendingIds.push(productId);
        }
      })
      .addCase(addProductToWishlist.fulfilled, (state, action) => {
        const productId =
          action.payload.product.id || action.payload.product._id;
        state.pendingIds = state.pendingIds.filter(id => id !== productId);
        state.wishlistIds = action.payload.productIds;
        const exists = state.items.some(
          item => (item.id || item._id) === productId,
        );
        if (!exists) {
          state.items.unshift(action.payload.product);
        }
      })
      .addCase(addProductToWishlist.rejected, (state, action) => {
        const productId = action.meta.arg.id || action.meta.arg._id;
        state.pendingIds = state.pendingIds.filter(id => id !== productId);
      })
      .addCase(removeProductFromWishlist.pending, (state, action) => {
        const productId = action.meta.arg;
        if (!state.pendingIds.includes(productId)) {
          state.pendingIds.push(productId);
        }
      })
      .addCase(removeProductFromWishlist.fulfilled, (state, action) => {
        const {productId, productIds} = action.payload;
        state.pendingIds = state.pendingIds.filter(id => id !== productId);
        state.wishlistIds = productIds;
        state.items = state.items.filter(
          item => (item.id || item._id) !== productId,
        );
      })
      .addCase(removeProductFromWishlist.rejected, (state, action) => {
        const productId = action.meta.arg;
        state.pendingIds = state.pendingIds.filter(id => id !== productId);
      });
  },
});

export default wishlistSlice.reducer;
export const {clearWishlistError} = wishlistSlice.actions;

export const selectWishlistItems = (state: RootState) => state.wishlist.items;
export const selectWishlistLoading = (state: RootState) =>
  state.wishlist.loading;
export const selectWishlistError = (state: RootState) => state.wishlist.error;
export const selectIsInWishlist = (state: RootState, productId: string) =>
  state.wishlist.wishlistIds.includes(productId);
export const selectIsWishlistPending = (state: RootState, productId: string) =>
  state.wishlist.pendingIds.includes(productId);
